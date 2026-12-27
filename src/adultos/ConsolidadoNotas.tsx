// Consolidado de notas del docente (/docente/notas): entrada por grupo, vistas por materia,
// una materia con todos los periodos, todo el periodo, ficha por niño y vista de transición.
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import './registro.css';
import './consolidado.css';
import { navegar } from '../navegacion';
import { AvisoColaRegistro } from './AvisoColaRegistro';
import {
  Boton,
  claveMateria,
  Encabezado,
  Enlace,
  EtiquetaMateria,
  Panel,
  TableroWidgets,
  Vacio,
  Widget,
} from './base';
import { Cargado, useCarga, useTitulo } from './comun';
import {
  asistenciaEntre,
  bajasDeNivel,
  buscadorDeNotas,
  faltaMucho,
  materiasConNotas,
  periodoDeNotas,
  PERIODOS,
  promediar,
  resumirMateria,
  type AsistenciaPeriodo,
  type BajaDeNivel,
  type BuscarNota,
} from './consolidado';
import {
  BarraNiveles,
  CasillaNota,
  DetalleDimension,
  DetalleFaltas,
  DetalleNota,
  HojaImprimir,
  nombreCortoMateria,
  NotaConNivel,
  textoBajaYAsistencia,
  type FilaImprimir,
} from './ConsolidadoPiezas';
import {
  cargarGrupos,
  cargarNinos,
  cargarPaquete,
  cartillaDeGrupo,
  hoyCo,
  identidadColegio,
  type GrupoDoc,
  type IdentidadColegio,
  type Nino,
  type Paquete,
} from './docente';
import { Cara, ConCortina, fechaCorta } from './docenteComun';
import {
  cargarEscalaColegio,
  desempenoDe,
  ESCALA_SUGERIDA,
  rangosDeEscala,
  type EscalaDesempeno,
} from './escala';
import {
  esMultigrado,
  gradosDelGrupo,
  resumenGradosGrupo,
  soloTransicion,
  useMapaMultigrado,
} from './gradosGrupo';
import { Icono } from './Icono';
import {
  cargarAsistencia,
  cargarNotasAno,
  formatearNota,
  leerPeriodos,
  MATERIAS_SUGERIDAS,
  materiaPorCartilla,
  useColaRegistro,
  type FilaAsistencia,
} from './registro';
import {
  cargarDimensionesGrupo,
  DIMENSIONES_TRANSICION,
  leerRegistroDimensiones,
  type DimensionTransicion,
  type RegistroDimensiones,
} from './tablero/dimensiones';
import { descargarHojas, type Hoja } from './tablero/excel';

const LLAVE_OBS_LOCAL = 'cuaderno.observaciones';

function decodificar(texto?: string): string {
  if (!texto) return '';
  try {
    return decodeURIComponent(texto);
  } catch {
    return texto;
  }
}

const rutaNotas = (grupoId: string, sub = '') => `/docente/notas/${encodeURIComponent(grupoId)}${sub}`;

const rutaPlanilla = (grupoId: string, periodo: number, materia: string) =>
  `/docente/grupos/${encodeURIComponent(grupoId)}/notas?periodo=${periodo}&materia=${encodeURIComponent(materia)}`;

/** Por debajo de 760 px no se pinta tabla: se muestra una lista de tarjetas por niño. */
function useEsMovil(): boolean {
  return useSyncExternalStore(
    (alCambiar) => {
      const mql = window.matchMedia('(max-width: 759px)');
      mql.addEventListener('change', alCambiar);
      return () => mql.removeEventListener('change', alCambiar);
    },
    () => window.matchMedia('(max-width: 759px)').matches,
    () => false,
  );
}

// ---------------------------------------------------------------- Excel

function hojaEscala(escala: EscalaDesempeno): Hoja {
  return {
    nombre: 'Escala',
    filas: [
      ['Nivel', 'Desde', 'Hasta'],
      ...rangosDeEscala(escala).map((r) => [r.etiqueta, r.min, r.max]),
    ],
  };
}

function hojaMateria(
  materia: string,
  ninos: readonly Nino[],
  buscar: BuscarNota,
  escala: EscalaDesempeno,
): Hoja {
  return {
    nombre: materia,
    filas: [
      ['Estudiante', 'Periodo 1', 'Periodo 2', 'Periodo 3', 'Periodo 4', 'Promedio', 'Nivel'],
      ...ninos.map((n) => {
        const valores = PERIODOS.map((p) => buscar(n.id, materia, p)?.valor);
        const presentes = valores.filter((v): v is number => typeof v === 'number');
        const prom = promediar(presentes);
        const des = prom ? desempenoDe(prom.valor, escala) : null;
        return [
          n.apodo,
          ...valores.map((v) => (typeof v === 'number' ? v : '')),
          prom ? prom.valor : '',
          des ? des.etiqueta : '',
        ];
      }),
    ],
  };
}

function hojaAsistencia(
  ninos: readonly Nino[],
  asistenciaPorPeriodo: Record<number, AsistenciaPeriodo>,
  disponible: boolean,
): Hoja {
  if (!disponible) {
    return { nombre: 'Asistencia', filas: [['Estado'], ['Sin datos de asistencia']] };
  }
  return {
    nombre: 'Asistencia',
    filas: [
      ['Estudiante', 'Periodo', 'Ausencias', 'Excusas'],
      ...ninos.flatMap((n) =>
        PERIODOS.map((p) => {
          const a = asistenciaPorPeriodo[p].de(n.id);
          return [n.apodo, `Periodo ${p}`, a.ausencias, a.excusas];
        }),
      ),
    ],
  };
}

function descargarConsolidadoCompleto(
  grupo: GrupoDoc,
  materias: readonly string[],
  ninos: readonly Nino[],
  buscar: BuscarNota,
  escala: EscalaDesempeno,
  asistenciaPorPeriodo: Record<number, AsistenciaPeriodo>,
  asistenciaDisponible: boolean,
) {
  descargarHojas(`Notas ${grupo.nombre}`, [
    ...materias.map((m) => hojaMateria(m, ninos, buscar, escala)),
    hojaAsistencia(ninos, asistenciaPorPeriodo, asistenciaDisponible),
    hojaEscala(escala),
  ]);
}

// ---------------------------------------------------------------- Entrada (/docente/notas)

export function ConsolidadoNotas({
  resto,
  docente,
}: {
  resto: string[];
  docente?: string;
}) {
  useTitulo('Notas');
  const gruposCarga = useCarga(cargarGrupos, 'grupos');
  const mapaMulti = useMapaMultigrado();

  return (
    <Cargado carga={gruposCarga}>
      {(grupos) => {
        if (grupos.length === 0) {
          return (
            <>
              <Encabezado titulo="Notas" />
              <Panel>
                <Vacio
                  titulo="Todavía no tiene grupos"
                  texto="Cree un grupo para ver sus notas por materia y periodo."
                >
                  <Boton variante="primario" icono="crear" ruta="/docente/grupos">
                    Crear grupo
                  </Boton>
                </Vacio>
              </Panel>
            </>
          );
        }

        const grupoIdRuta = decodificar(resto[0]);
        if (!grupoIdRuta && grupos.length > 1) {
          const cols = grupos.length === 2 ? 3 : 2;
          return (
            <>
              <Encabezado titulo="Notas" meta="Elija un grupo" />
              <TableroWidgets label="Grupos">
                {grupos.map((g) => {
                  const mat = claveMateria(cartillaDeGrupo(g));
                  return (
                    <Widget
                      key={g.id}
                      cols={cols}
                      materia={mat}
                      suave
                      icono="grupos"
                      etiqueta={<EtiquetaMateria materia={mat} texto={resumenGradosGrupo(g, mapaMulti)} />}
                      titulo={g.nombre}
                      dato={g.ninos}
                      linea={g.ninos === 1 ? 'Niño' : 'Niños'}
                      ruta={rutaNotas(g.id)}
                    />
                  );
                })}
              </TableroWidgets>
            </>
          );
        }

        const grupo = grupoIdRuta ? grupos.find((g) => g.id === grupoIdRuta) : grupos[0];
        if (!grupo) {
          return (
            <>
              <Encabezado titulo="Notas" volver={{ ruta: '/docente/notas', etiqueta: 'Notas' }} />
              <Panel>
                <Vacio titulo="No se encontró este grupo" texto="Elija uno de sus grupos para ver sus notas.">
                  <Boton variante="primario" ruta="/docente/notas">
                    Volver a Notas
                  </Boton>
                </Vacio>
              </Panel>
            </>
          );
        }

        return (
          <ConCortina>
            <ConsolidadoGrupo
              key={grupo.id}
              grupo={grupo}
              grupos={grupos}
              sub={resto.slice(1)}
              docente={docente}
            />
          </ConCortina>
        );
      }}
    </Cargado>
  );
}

// ---------------------------------------------------------------- Contenedor del grupo (permanece montado)

type DetalleAbierto =
  | { tipo: 'nota'; nino: Nino; materia: string; periodo: number }
  | { tipo: 'faltas'; nino: Nino; periodo: number };

interface DatosGrupo {
  grupo: GrupoDoc;
  grupos: GrupoDoc[];
  ninos: Nino[];
  paquete: Paquete;
  escala: EscalaDesempeno;
  identidad: IdentidadColegio | null;
  hoy: string;
  docente?: string;
  periodo: number;
  alCambiarPeriodo: (p: number) => void;
  materias: string[];
  buscar: BuscarNota;
  asistenciaPorPeriodo: Record<number, AsistenciaPeriodo>;
  asistenciaDisponible: boolean;
  abrirNota: (nino: Nino, materia: string, periodo: number) => void;
  abrirFaltas: (nino: Nino, periodo: number) => void;
  descargarTodo: () => void;
}

function ConsolidadoGrupo({
  grupo,
  grupos,
  sub,
  docente,
}: {
  grupo: GrupoDoc;
  grupos: GrupoDoc[];
  sub: string[];
  docente?: string;
}) {
  const hoy = hoyCo();
  const ano = Number(hoy.slice(0, 4));
  const periodos = useMemo(() => leerPeriodos(ano), [ano]);
  const [periodo, setPeriodo] = useState<number>(() => periodoDeNotas(periodos, hoy));
  const [detalle, setDetalle] = useState<DetalleAbierto | null>(null);
  const mapaMulti = useMapaMultigrado();
  const esSoloTransicion = soloTransicion(grupo, mapaMulti);
  const conTransicionMulti = !esSoloTransicion && esMultigrado(grupo, mapaMulti) && gradosDelGrupo(grupo, mapaMulti).includes('Preescolar');
  const colaReg = useColaRegistro();

  const ninosCarga = useCarga(() => cargarNinos(grupo.id), `cons-ninos-${grupo.id}`);
  const cartilla = cartillaDeGrupo(grupo);
  const paqueteCarga = useCarga(() => cargarPaquete(cartilla), `cons-paquete-${cartilla}`);
  const notasCarga = useCarga(
    () => (esSoloTransicion ? Promise.resolve({ activoEnNube: true, deCopia: false, notas: [] }) : cargarNotasAno(grupo.id)),
    `cons-notas-${grupo.id}-${esSoloTransicion ? 't' : 'n'}`,
  );
  // Si la asistencia falla, las notas siguen visibles y en su lugar se indica «Sin datos de asistencia».
  const asistCarga = useCarga(
    () =>
      cargarAsistencia(grupo.id, `${ano}-01-01`)
        .then((r) => ({ ok: true as const, filas: r.filas }))
        .catch(() => ({ ok: false as const, filas: [] as FilaAsistencia[] })),
    `cons-asist-${grupo.id}-${ano}`,
  );
  const escalaCarga = useCarga(() => cargarEscalaColegio(grupo.colegio_id), `cons-escala-${grupo.colegio_id}`);
  const identidadCarga = useCarga(
    () => identidadColegio(grupo.colegio_id).catch(() => null),
    `cons-identidad-${grupo.colegio_id}`,
  );

  const ninos = useMemo(
    () => (ninosCarga.datos ?? []).filter((n) => !n.archivado_en),
    [ninosCarga.datos],
  );
  const notas = useMemo(() => notasCarga.datos?.notas ?? [], [notasCarga.datos]);
  const escala = escalaCarga.datos?.escala ?? ESCALA_SUGERIDA;
  const buscar = useMemo(() => buscadorDeNotas(notas), [notas]);
  const materias = useMemo(
    () => materiasConNotas(notas, materiaPorCartilla(cartilla)),
    [notas, cartilla],
  );

  const asistenciaDisponible = asistCarga.datos?.ok === true;
  const asistenciaPorPeriodo = useMemo(() => {
    const filas = asistCarga.datos?.filas ?? [];
    const mapa: Record<number, AsistenciaPeriodo> = {};
    for (const p of PERIODOS) {
      mapa[p] = asistenciaEntre(filas, periodos[String(p)] ?? periodos['1']);
    }
    return mapa;
  }, [asistCarga.datos, periodos]);

  const falta024 = notasCarga.datos?.activoEnNube === false || colaReg.falta024;
  const deCopia = notasCarga.datos?.deCopia === true;

  if (!ninosCarga.datos || !paqueteCarga.datos || !notasCarga.datos) {
    const pendiente = !ninosCarga.datos ? ninosCarga : !paqueteCarga.datos ? paqueteCarga : notasCarga;
    return (
      <>
        <Encabezado titulo={esSoloTransicion ? 'Avance' : 'Notas'} meta={grupo.nombre} />
        <Cargado carga={pendiente as typeof ninosCarga}>{() => null}</Cargado>
      </>
    );
  }

  if (esSoloTransicion) {
    return (
      <VistaTransicion
        grupo={grupo}
        grupos={grupos}
        ninos={ninos}
        paquete={paqueteCarga.datos}
        ano={ano}
        periodo={periodo}
        periodos={periodos}
        alCambiarPeriodo={setPeriodo}
        asistenciaPorPeriodo={asistenciaPorPeriodo}
        asistenciaDisponible={asistenciaDisponible}
      />
    );
  }

  const datos: DatosGrupo = {
    grupo,
    grupos,
    ninos,
    paquete: paqueteCarga.datos,
    escala,
    identidad: identidadCarga.datos ?? null,
    hoy,
    docente,
    periodo,
    alCambiarPeriodo: setPeriodo,
    materias,
    buscar,
    asistenciaPorPeriodo,
    asistenciaDisponible,
    abrirNota: (nino, materia, p) => setDetalle({ tipo: 'nota', nino, materia, periodo: p }),
    abrirFaltas: (nino, p) => setDetalle({ tipo: 'faltas', nino, periodo: p }),
    descargarTodo: () =>
      descargarConsolidadoCompleto(
        grupo,
        materias,
        ninos,
        buscar,
        escala,
        asistenciaPorPeriodo,
        asistenciaDisponible,
      ),
  };

  const tipoVista = sub[0] ?? '';
  const argVista = decodificar(sub[1]);

  let vistaContenido;
  if (tipoVista === 'materia' && argVista) {
    vistaContenido = <VistaUnaMateria datos={datos} materia={argVista} />;
  } else if (tipoVista === 'periodo') {
    vistaContenido = <VistaTodoPeriodo datos={datos} />;
  } else if (tipoVista === 'nino' && argVista) {
    vistaContenido = <VistaUnNino datos={datos} ninoId={argVista} />;
  } else {
    vistaContenido = <VistaMaterias datos={datos} />;
  }

  const hayAvisos = conTransicionMulti || deCopia || (!falta024 && colaReg.notasPorSubir > 0);

  return (
    <>
      {hayAvisos && (
        <div className="cons-pantalla no-imprimir">
          {conTransicionMulti && (
            <p className="nota">Los niños de transición no llevan nota; su avance va en el informe.</p>
          )}
          {deCopia && (
            <p className="nota" role="status">
              Sin señal: ve las últimas notas guardadas en este aparato.
            </p>
          )}
          <AvisoColaRegistro
            tipo="notas"
            cantidad={colaReg.notasPorSubir}
            ocultar={falta024}
            alSubir={notasCarga.recargar}
          />
        </div>
      )}

      {vistaContenido}

      {detalle?.tipo === 'nota' && (
        <DetalleNota
          grupoId={grupo.id}
          nino={detalle.nino}
          materia={detalle.materia}
          periodo={detalle.periodo}
          nota={buscar(detalle.nino.id, detalle.materia, detalle.periodo)}
          escala={escala}
          alGuardar={notasCarga.recargar}
          alCerrar={() => setDetalle(null)}
        />
      )}

      {detalle?.tipo === 'faltas' && (
        <DetalleFaltas
          nino={detalle.nino}
          periodo={detalle.periodo}
          asistencia={asistenciaPorPeriodo[detalle.periodo].de(detalle.nino.id)}
          alCerrar={() => setDetalle(null)}
        />
      )}
    </>
  );
}

// ---------------------------------------------------------------- Controles compartidos

function SelectorGrupos({ grupos, actualId }: { grupos: GrupoDoc[]; actualId: string }) {
  if (grupos.length <= 1) return null;
  return (
    <div className="cons-chips" role="group" aria-label="Cambiar de grupo">
      {grupos.map((g) => (
        <button
          key={g.id}
          type="button"
          className="cons-chip"
          aria-pressed={g.id === actualId}
          onClick={() => navegar(rutaNotas(g.id))}
        >
          {g.nombre}
        </button>
      ))}
    </div>
  );
}

function SelectorPeriodo({ periodo, alCambiar }: { periodo: number; alCambiar: (p: number) => void }) {
  return (
    <div className="cons-grupo-controles" role="group" aria-label="Elegir periodo">
      <span className="cons-rotulo">Periodo</span>
      <div className="cons-chips">
        {PERIODOS.map((p) => (
          <button
            key={p}
            type="button"
            className="cons-chip"
            aria-pressed={periodo === p}
            onClick={() => alCambiar(p)}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}

function SelectorVista({ grupoId, activa }: { grupoId: string; activa: 'materias' | 'periodo' }) {
  return (
    <div className="cons-vistas" role="group" aria-label="Cambiar vista">
      <Enlace
        ruta={rutaNotas(grupoId)}
        className={activa === 'materias' ? 'cons-vista-btn cons-vista-btn--activa' : 'cons-vista-btn'}
        actual={activa === 'materias'}
      >
        Por materia
      </Enlace>
      <Enlace
        ruta={rutaNotas(grupoId, '/periodo')}
        className={activa === 'periodo' ? 'cons-vista-btn cons-vista-btn--activa' : 'cons-vista-btn'}
        actual={activa === 'periodo'}
      >
        Todas las materias
      </Enlace>
    </div>
  );
}

// ---------------------------------------------------------------- Vista 1: Materias

function VistaMaterias({ datos }: { datos: DatosGrupo }) {
  const {
    grupo,
    grupos,
    ninos,
    paquete,
    escala,
    identidad,
    hoy,
    docente,
    periodo,
    alCambiarPeriodo,
    materias,
    buscar,
    asistenciaPorPeriodo,
    asistenciaDisponible,
    descargarTodo,
  } = datos;
  useTitulo(`Notas · ${grupo.nombre}`);
  const [verTodosMirar, setVerTodosMirar] = useState(false);

  const resumenes = useMemo(
    () => materias.map((m) => resumirMateria(ninos, buscar, m, periodo, escala)),
    [materias, ninos, buscar, periodo, escala],
  );

  const otrasMaterias = useMemo(
    () => MATERIAS_SUGERIDAS.filter((m) => !materias.includes(m)),
    [materias],
  );

  // Niños que bajaron de nivel en alguna materia del periodo y además faltaron mucho.
  const paraMirar = useMemo(() => {
    if (!asistenciaDisponible) return [];
    const asistPeriodo = asistenciaPorPeriodo[periodo];
    const lista: { nino: Nino; bajas: BajaDeNivel[]; texto: string }[] = [];
    for (const n of ninos) {
      const bajas = bajasDeNivel(n.id, materias, periodo, buscar, escala);
      if (bajas.length === 0) continue;
      const asist = asistPeriodo.de(n.id);
      if (!faltaMucho(asist, asistPeriodo.diasTomados)) continue;
      lista.push({ nino: n, bajas, texto: textoBajaYAsistencia(bajas, asist) });
    }
    return lista;
  }, [asistenciaDisponible, asistenciaPorPeriodo, periodo, ninos, materias, buscar, escala]);

  const visiblesMirar = verTodosMirar ? paraMirar : paraMirar.slice(0, 5);

  const filasImprimir: FilaImprimir[] = ninos.map((n, i) => {
    const vals = materias.map((m) => buscar(n.id, m, periodo)?.valor);
    const prom = promediar(vals.filter((v): v is number => typeof v === 'number'));
    const faltas = asistenciaDisponible ? String(asistenciaPorPeriodo[periodo].de(n.id).dias.length) : '—';
    return {
      clave: n.id,
      celdas: [
        String(i + 1),
        n.apodo,
        ...vals.map((v) => (typeof v === 'number' ? formatearNota(v, ',') : '—')),
        prom ? formatearNota(prom.valor, ',') : '—',
        faltas,
      ],
    };
  });

  return (
    <>
      <div className="cons-pantalla no-imprimir">
        <Encabezado
          titulo="Notas"
          meta={grupo.nombre}
          volver={
            grupos.length > 1
              ? { ruta: '/docente/notas', etiqueta: 'Grupos' }
              : { ruta: `/docente/grupos/${encodeURIComponent(grupo.id)}`, etiqueta: `Grupo ${grupo.nombre}` }
          }
        />

        <SelectorGrupos grupos={grupos} actualId={grupo.id} />

        <div className="cons-barra">
          <SelectorPeriodo periodo={periodo} alCambiar={alCambiarPeriodo} />
          <div className="cons-grupo-controles">
            <SelectorVista grupoId={grupo.id} activa="materias" />
            {ninos.length > 0 && (
              <Boton icono="descargar" onClick={descargarTodo}>
                Excel
              </Boton>
            )}
          </div>
        </div>

        {ninos.length === 0 ? (
          <Panel>
            <Vacio
              titulo={`Todavía no hay niños en ${grupo.nombre}`}
              texto="Agregue los niños del grupo para llevar sus notas."
            >
              <Boton variante="primario" icono="crear" ruta={`/docente/grupos/${encodeURIComponent(grupo.id)}`}>
                Agregar niños
              </Boton>
            </Vacio>
          </Panel>
        ) : (
          <>
            {paraMirar.length > 0 && (
              <Panel titulo="Para acompañar">
                <div className="cons-mirar">
                  {visiblesMirar.map((item) => (
                    <Enlace
                      key={item.nino.id}
                      ruta={rutaNotas(grupo.id, `/nino/${encodeURIComponent(item.nino.id)}`)}
                      className="cons-mirar__item"
                    >
                      <Cara paquete={paquete} avatar={item.nino.avatar} className="cara-d--32" />
                      <span className="cons-mirar__texto">
                        <span className="cons-mirar__nombre">{item.nino.apodo}</span>
                        <span className="cons-mirar__motivo">{item.texto}</span>
                      </span>
                      <Icono nombre="siguiente" tam={18} />
                    </Enlace>
                  ))}
                </div>
                {paraMirar.length > 5 && (
                  <div>
                    <Boton variante="texto" onClick={() => setVerTodosMirar((v) => !v)}>
                      {verTodosMirar ? 'Ver menos' : `Ver todos (${paraMirar.length})`}
                    </Boton>
                  </div>
                )}
              </Panel>
            )}

            <div className="cons-materias" aria-label="Materias del grupo">
              {resumenes.map((res) => {
                const mat = claveMateria(res.materia);
                const completas = res.faltan === 0;
                return (
                  <Enlace
                    key={res.materia}
                    ruta={rutaNotas(grupo.id, `/materia/${encodeURIComponent(res.materia)}`)}
                    className="cons-materia-card"
                    materia={mat}
                  >
                    <div className="cons-materia-card__cabeza">
                      <h2 className="cons-materia-card__titulo">{res.materia}</h2>
                      <span
                        className={
                          completas
                            ? 'cons-materia-card__estado cons-materia-card__estado--ok'
                            : 'cons-materia-card__estado'
                        }
                      >
                        {completas ? 'Completas' : res.faltan === 1 ? '1 sin nota' : `${res.faltan} sin nota`}
                      </span>
                    </div>

                    <div className="cons-materia-card__dato">
                      {res.promedio ? (
                        <NotaConNivel valor={res.promedio.valor} escala={escala} grande />
                      ) : (
                        <span className="cons-sin-notas">Sin notas</span>
                      )}
                    </div>

                    <BarraNiveles niveles={res.niveles} />
                  </Enlace>
                );
              })}
            </div>

            {otrasMaterias.length > 0 && (
              <Panel titulo="Agregar otra materia">
                <div className="cons-chips">
                  {otrasMaterias.map((m) => (
                    <Enlace key={m} ruta={rutaPlanilla(grupo.id, periodo, m)} className="cons-chip">
                      <Icono nombre="crear" tam={16} />
                      {m}
                    </Enlace>
                  ))}
                </div>
              </Panel>
            )}
          </>
        )}
      </div>

      <HojaImprimir
        identidad={identidad}
        grupoNombre={grupo.nombre}
        subtitulo={`Periodo ${periodo}`}
        docente={docente}
        fecha={hoy}
        escala={escala}
        columnas={['#', 'Estudiante', ...materias, 'Promedio', 'Faltas']}
        filas={filasImprimir}
      />
    </>
  );
}

// ---------------------------------------------------------------- Vista 2: Una materia

function VistaUnaMateria({ datos, materia }: { datos: DatosGrupo; materia: string }) {
  const {
    grupo,
    ninos,
    paquete,
    escala,
    identidad,
    hoy,
    docente,
    periodo,
    alCambiarPeriodo,
    buscar,
    asistenciaPorPeriodo,
    asistenciaDisponible,
    abrirNota,
    abrirFaltas,
  } = datos;
  useTitulo(`${materia} · ${grupo.nombre}`);
  const esMovil = useEsMovil();
  const [filtro, setFiltro] = useState<'todos' | 'faltan' | 'bajo'>('todos');
  const [copiado, setCopiado] = useState(false);
  const [respaldoCopiar, setRespaldoCopiar] = useState<string | null>(null);

  useEffect(() => {
    if (!copiado) return;
    const t = window.setTimeout(() => setCopiado(false), 2600);
    return () => window.clearTimeout(t);
  }, [copiado]);

  const conteos = useMemo(() => {
    let faltan = 0;
    let bajo = 0;
    for (const n of ninos) {
      const nota = buscar(n.id, materia, periodo);
      if (!nota) faltan++;
      else if (desempenoDe(nota.valor, escala)?.nivel === 'bajo') bajo++;
    }
    return { faltan, bajo };
  }, [ninos, buscar, materia, periodo, escala]);

  const visibles = useMemo(() => {
    return ninos.filter((n) => {
      const nota = buscar(n.id, materia, periodo);
      if (filtro === 'faltan') return !nota;
      if (filtro === 'bajo') return Boolean(nota && desempenoDe(nota.valor, escala)?.nivel === 'bajo');
      return true;
    });
  }, [ninos, buscar, materia, periodo, escala, filtro]);

  const promediosGrupo = useMemo(
    () => PERIODOS.map((p) => resumirMateria(ninos, buscar, materia, p, escala).promedio),
    [ninos, buscar, materia, escala],
  );

  const promedioGeneralGrupo = useMemo(() => {
    const proms = ninos
      .map((n) => {
        const vals = PERIODOS.map((p) => buscar(n.id, materia, p)?.valor).filter(
          (v): v is number => typeof v === 'number',
        );
        return promediar(vals)?.valor;
      })
      .filter((v): v is number => typeof v === 'number');
    return promediar(proms);
  }, [ninos, buscar, materia]);

  // Copia la columna del periodo elegido en el orden de la lista para pegar en Web Colegios.
  const copiarColumnaWebColegios = async () => {
    const texto = ninos
      .map((n) => {
        const nota = buscar(n.id, materia, periodo);
        return nota ? formatearNota(nota.valor, ',') : '';
      })
      .join('\n');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('sin-portapapeles');
      await navigator.clipboard.writeText(texto);
      setRespaldoCopiar(null);
      setCopiado(true);
    } catch {
      setCopiado(false);
      setRespaldoCopiar(texto);
    }
  };

  const descargarMateria = () => {
    const hoja: Hoja = {
      nombre: materia,
      filas: [
        ['Estudiante', 'Periodo 1', 'Periodo 2', 'Periodo 3', 'Periodo 4', 'Promedio', 'Nivel', `Faltas P${periodo}`],
        ...ninos.map((n) => {
          const vals = PERIODOS.map((p) => buscar(n.id, materia, p)?.valor);
          const prom = promediar(vals.filter((v): v is number => typeof v === 'number'));
          const des = prom ? desempenoDe(prom.valor, escala) : null;
          const faltas = asistenciaDisponible ? asistenciaPorPeriodo[periodo].de(n.id).dias.length : '';
          return [
            n.apodo,
            ...vals.map((v) => (typeof v === 'number' ? v : '')),
            prom ? prom.valor : '',
            des ? des.etiqueta : '',
            faltas,
          ];
        }),
      ],
    };
    descargarHojas(`Notas ${grupo.nombre} ${materia}`, [hoja, hojaEscala(escala)]);
  };

  const asistPeriodo = asistenciaPorPeriodo[periodo];

  const filasImprimir: FilaImprimir[] = ninos.map((n, i) => {
    const vals = PERIODOS.map((p) => buscar(n.id, materia, p)?.valor);
    const prom = promediar(vals.filter((v): v is number => typeof v === 'number'));
    const faltas = asistenciaDisponible ? String(asistPeriodo.de(n.id).dias.length) : '—';
    return {
      clave: n.id,
      celdas: [
        String(i + 1),
        n.apodo,
        ...vals.map((v) => (typeof v === 'number' ? formatearNota(v, ',') : '—')),
        prom ? formatearNota(prom.valor, ',') : '—',
        faltas,
      ],
    };
  });

  const pieImprimir = [
    '',
    'Promedio del grupo',
    ...promediosGrupo.map((p) => (p ? formatearNota(p.valor, ',') : '—')),
    promedioGeneralGrupo ? formatearNota(promedioGeneralGrupo.valor, ',') : '—',
    '',
  ];

  const promPeriodoActual = promediosGrupo[periodo - 1];

  // En el celular van después de la lista, para llegar pronto a los niños.
  const sacarNotas = (
    <>
      <Boton icono={copiado ? 'marca' : 'copiar'} onClick={() => void copiarColumnaWebColegios()}>
        {copiado ? 'Columna copiada' : 'Copiar para Web Colegios'}
      </Boton>
      <Boton icono="descargar" onClick={descargarMateria}>
        Excel
      </Boton>
      <Boton icono="imprimir" onClick={() => window.print()}>
        Imprimir
      </Boton>
    </>
  );
  const columnaParaCopiar = respaldoCopiar !== null && (
    <Panel titulo="Columna para Web Colegios">
      <p className="meta">Mantenga presionado y copie esta columna en el orden de la lista.</p>
      <div className="campo">
        <textarea
          readOnly
          rows={Math.min(10, Math.max(4, ninos.length))}
          value={respaldoCopiar}
          aria-label="Columna de notas para Web Colegios"
          onFocus={(e) => e.currentTarget.select()}
        />
      </div>
      <Boton onClick={() => setRespaldoCopiar(null)}>Cerrar</Boton>
    </Panel>
  );

  return (
    <>
      <div className="cons-pantalla no-imprimir">
        <Encabezado
          titulo={materia}
          meta={`${grupo.nombre} · Periodo ${periodo}`}
          volver={{ ruta: rutaNotas(grupo.id), etiqueta: 'Notas' }}
        />

        <div className="cons-barra">
          <SelectorPeriodo periodo={periodo} alCambiar={alCambiarPeriodo} />
          <div className="cons-chips" role="group" aria-label="Filtrar estudiantes">
            <button
              type="button"
              className="cons-chip"
              aria-pressed={filtro === 'todos'}
              onClick={() => setFiltro('todos')}
            >
              Todos ({ninos.length})
            </button>
            <button
              type="button"
              className="cons-chip"
              aria-pressed={filtro === 'faltan'}
              onClick={() => setFiltro('faltan')}
            >
              Sin nota ({conteos.faltan})
            </button>
            <button
              type="button"
              className="cons-chip"
              aria-pressed={filtro === 'bajo'}
              onClick={() => setFiltro('bajo')}
            >
              En Bajo ({conteos.bajo})
            </button>
          </div>
        </div>

        <div className="acciones">
          <Boton variante="primario" icono="registro" ruta={rutaPlanilla(grupo.id, periodo, materia)}>
            Llenar planilla
          </Boton>
          {!esMovil && sacarNotas}
        </div>
        {!esMovil && columnaParaCopiar}

        {ninos.length === 0 ? (
          <Panel>
            <Vacio
              titulo={`Todavía no hay niños en ${grupo.nombre}`}
              texto="Agregue los niños del grupo para llevar sus notas."
            >
              <Boton variante="primario" icono="crear" ruta={`/docente/grupos/${encodeURIComponent(grupo.id)}`}>
                Agregar niños
              </Boton>
            </Vacio>
          </Panel>
        ) : visibles.length === 0 ? (
          <Panel>
            <Vacio titulo="Ningún niño en este filtro" texto="Pruebe ver todos los estudiantes del grupo.">
              <Boton onClick={() => setFiltro('todos')}>Ver todos</Boton>
            </Vacio>
          </Panel>
        ) : esMovil ? (
          <>
            <ul className="cons-lista-movil" aria-label={`Notas de ${materia}`}>
              {visibles.map((n) => {
                const vals = PERIODOS.map((p) => buscar(n.id, materia, p)?.valor).filter(
                  (v): v is number => typeof v === 'number',
                );
                const prom = promediar(vals);
                const asist = asistPeriodo.de(n.id);
                const alertaFaltas = asistenciaDisponible && faltaMucho(asist, asistPeriodo.diasTomados);
                return (
                  <li key={n.id} className="cons-card-nino">
                    <div className="cons-card-nino__cabeza">
                      <Enlace
                        ruta={rutaNotas(grupo.id, `/nino/${encodeURIComponent(n.id)}`)}
                        className="cons-nino-enlace"
                      >
                        <Cara paquete={paquete} avatar={n.avatar} className="cara-d--32" />
                        <span className="cons-nino-nombre">{n.apodo}</span>
                      </Enlace>
                    </div>

                    <div className="cons-rejilla-4">
                      {PERIODOS.map((p) => (
                        <CasillaNota
                          key={p}
                          nota={buscar(n.id, materia, p)}
                          escala={escala}
                          apodo={n.apodo}
                          materia={materia}
                          periodo={p}
                          etiquetaArriba={`P${p}`}
                          activa={p === periodo}
                          alTocar={() => abrirNota(n, materia, p)}
                        />
                      ))}
                    </div>

                    <div className="cons-card-nino__pie">
                      <div className="cons-card-nino__bloque">
                        <span className="meta">Promedio</span>
                        {prom ? (
                          <div className="cons-prom" style={{ alignItems: 'flex-start' }}>
                            <NotaConNivel valor={prom.valor} escala={escala} />
                            <span className="cons-prom__de">
                              {prom.de === 1 ? '(de 1 periodo)' : `(de ${prom.de} periodos)`}
                            </span>
                          </div>
                        ) : (
                          <span className="meta">Sin notas</span>
                        )}
                      </div>

                      <div className="cons-card-nino__bloque" style={{ alignItems: 'flex-end' }}>
                        <span className="meta">Faltas P{periodo}</span>
                        {asistenciaDisponible ? (
                          <button
                            type="button"
                            className={alertaFaltas ? 'cons-faltas-btn cons-faltas-btn--alerta' : 'cons-faltas-btn'}
                            aria-label={`Faltas de ${n.apodo} en periodo ${periodo}: ${asist.ausencias} ausencias y ${asist.excusas} excusas`}
                            onClick={() => abrirFaltas(n, periodo)}
                          >
                            {asist.dias.length === 0 ? '0' : `${asist.dias.length} ${asist.dias.length === 1 ? 'día' : 'días'}`}
                          </button>
                        ) : (
                          <span className="meta">Sin datos de asistencia</span>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="cons-resumen-pie">
              <strong>Promedio del grupo · Periodo {periodo}</strong>
              {promPeriodoActual ? (
                <div className="cons-grupo-controles">
                  <NotaConNivel valor={promPeriodoActual.valor} escala={escala} />
                </div>
              ) : (
                <span className="meta">Sin notas</span>
              )}
            </div>
          </>
        ) : (
          <div className="cons-tabla-wrap">
            <table className="cons-tabla">
              <thead>
                <tr>
                  <th scope="col">Estudiante</th>
                  {PERIODOS.map((p) => (
                    <th key={p} scope="col" className={p === periodo ? 'cons-col--activa' : undefined}>
                      Periodo {p}
                    </th>
                  ))}
                  <th scope="col">Promedio</th>
                  <th scope="col">Faltas (P{periodo})</th>
                </tr>
              </thead>
              <tbody>
                {visibles.map((n) => {
                  const vals = PERIODOS.map((p) => buscar(n.id, materia, p)?.valor).filter(
                    (v): v is number => typeof v === 'number',
                  );
                  const prom = promediar(vals);
                  const asist = asistPeriodo.de(n.id);
                  const alertaFaltas = asistenciaDisponible && faltaMucho(asist, asistPeriodo.diasTomados);
                  return (
                    <tr key={n.id}>
                      <th scope="row">
                        <Enlace
                          ruta={rutaNotas(grupo.id, `/nino/${encodeURIComponent(n.id)}`)}
                          className="cons-nino-enlace"
                        >
                          <Cara paquete={paquete} avatar={n.avatar} className="cara-d--32" />
                          <span className="cons-nino-nombre">{n.apodo}</span>
                        </Enlace>
                      </th>
                      {PERIODOS.map((p) => (
                        <td key={p} className={p === periodo ? 'cons-col--activa' : undefined}>
                          <CasillaNota
                            nota={buscar(n.id, materia, p)}
                            escala={escala}
                            apodo={n.apodo}
                            materia={materia}
                            periodo={p}
                            activa={p === periodo}
                            alTocar={() => abrirNota(n, materia, p)}
                          />
                        </td>
                      ))}
                      <td>
                        {prom ? (
                          <div className="cons-prom">
                            <NotaConNivel valor={prom.valor} escala={escala} />
                            <span className="cons-prom__de">
                              {prom.de === 1 ? '(de 1 periodo)' : `(de ${prom.de} periodos)`}
                            </span>
                          </div>
                        ) : (
                          <span className="meta">Sin notas</span>
                        )}
                      </td>
                      <td>
                        {asistenciaDisponible ? (
                          <button
                            type="button"
                            className={alertaFaltas ? 'cons-faltas-btn cons-faltas-btn--alerta' : 'cons-faltas-btn'}
                            aria-label={`Faltas de ${n.apodo} en periodo ${periodo}: ${asist.ausencias} ausencias y ${asist.excusas} excusas`}
                            onClick={() => abrirFaltas(n, periodo)}
                          >
                            {asist.dias.length === 0 ? '0' : `${asist.dias.length} ${asist.dias.length === 1 ? 'día' : 'días'}`}
                          </button>
                        ) : (
                          <span className="meta">Sin datos de asistencia</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">Promedio del grupo</th>
                  {promediosGrupo.map((prom, idx) => (
                    <td key={PERIODOS[idx]} className={PERIODOS[idx] === periodo ? 'cons-col--activa' : undefined}>
                      {prom ? (
                        <div className="cons-prom">
                          <NotaConNivel valor={prom.valor} escala={escala} />
                        </div>
                      ) : (
                        <span className="meta">Sin notas</span>
                      )}
                    </td>
                  ))}
                  <td>
                    {promedioGeneralGrupo ? (
                      <div className="cons-prom">
                        <NotaConNivel valor={promedioGeneralGrupo.valor} escala={escala} />
                      </div>
                    ) : (
                      <span className="meta">Sin notas</span>
                    )}
                  </td>
                  <td>—</td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}

        {esMovil && <div className="acciones">{sacarNotas}</div>}
        {esMovil && columnaParaCopiar}

        <p className="cons-siee">
          El promedio es una ayuda; la nota definitiva la decide el SIEE de su colegio.
        </p>
      </div>

      <HojaImprimir
        identidad={identidad}
        grupoNombre={grupo.nombre}
        subtitulo={`Materia: ${materia} · Faltas del periodo ${periodo}`}
        docente={docente}
        fecha={hoy}
        escala={escala}
        columnas={['#', 'Estudiante', 'Periodo 1', 'Periodo 2', 'Periodo 3', 'Periodo 4', 'Promedio', `Faltas P${periodo}`]}
        filas={filasImprimir}
        pie={pieImprimir}
      />
    </>
  );
}

// ---------------------------------------------------------------- Vista 3: Todo el periodo

function VistaTodoPeriodo({ datos }: { datos: DatosGrupo }) {
  const {
    grupo,
    grupos,
    ninos,
    paquete,
    escala,
    identidad,
    hoy,
    docente,
    periodo,
    alCambiarPeriodo,
    materias,
    buscar,
    asistenciaPorPeriodo,
    asistenciaDisponible,
    abrirNota,
    abrirFaltas,
    descargarTodo,
  } = datos;
  useTitulo(`Periodo ${periodo} · ${grupo.nombre}`);
  const esMovil = useEsMovil();
  const [filtro, setFiltro] = useState<'todos' | 'faltan' | 'bajo'>('todos');

  const conteos = useMemo(() => {
    let faltan = 0;
    let bajo = 0;
    for (const n of ninos) {
      let leFalta = false;
      let tieneBajo = false;
      for (const m of materias) {
        const nota = buscar(n.id, m, periodo);
        if (!nota) leFalta = true;
        else if (desempenoDe(nota.valor, escala)?.nivel === 'bajo') tieneBajo = true;
      }
      if (leFalta) faltan++;
      if (tieneBajo) bajo++;
    }
    return { faltan, bajo };
  }, [ninos, materias, buscar, periodo, escala]);

  const visibles = useMemo(() => {
    return ninos.filter((n) => {
      if (filtro === 'faltan') return materias.some((m) => !buscar(n.id, m, periodo));
      if (filtro === 'bajo') {
        return materias.some((m) => {
          const nota = buscar(n.id, m, periodo);
          return Boolean(nota && desempenoDe(nota.valor, escala)?.nivel === 'bajo');
        });
      }
      return true;
    });
  }, [ninos, materias, buscar, periodo, escala, filtro]);

  const promediosMateria = useMemo(
    () => materias.map((m) => resumirMateria(ninos, buscar, m, periodo, escala).promedio),
    [materias, ninos, buscar, periodo, escala],
  );

  const promedioGeneralPeriodo = useMemo(() => {
    const proms = ninos
      .map((n) => {
        const vals = materias
          .map((m) => buscar(n.id, m, periodo)?.valor)
          .filter((v): v is number => typeof v === 'number');
        return promediar(vals)?.valor;
      })
      .filter((v): v is number => typeof v === 'number');
    return promediar(proms);
  }, [ninos, materias, buscar, periodo]);

  const asistPeriodo = asistenciaPorPeriodo[periodo];

  const filasImprimir: FilaImprimir[] = ninos.map((n, i) => {
    const vals = materias.map((m) => buscar(n.id, m, periodo)?.valor);
    const prom = promediar(vals.filter((v): v is number => typeof v === 'number'));
    const faltas = asistenciaDisponible ? String(asistPeriodo.de(n.id).dias.length) : '—';
    return {
      clave: n.id,
      celdas: [
        String(i + 1),
        n.apodo,
        ...vals.map((v) => (typeof v === 'number' ? formatearNota(v, ',') : '—')),
        prom ? formatearNota(prom.valor, ',') : '—',
        faltas,
      ],
    };
  });

  const pieImprimir = [
    '',
    'Promedio del grupo',
    ...promediosMateria.map((p) => (p ? formatearNota(p.valor, ',') : '—')),
    promedioGeneralPeriodo ? formatearNota(promedioGeneralPeriodo.valor, ',') : '—',
    '',
  ];

  return (
    <>
      <div className="cons-pantalla no-imprimir">
        <Encabezado
          titulo={`Periodo ${periodo}`}
          meta={grupo.nombre}
          volver={{ ruta: rutaNotas(grupo.id), etiqueta: 'Notas' }}
        />

        <SelectorGrupos grupos={grupos} actualId={grupo.id} />

        <div className="cons-barra">
          <SelectorPeriodo periodo={periodo} alCambiar={alCambiarPeriodo} />
          <SelectorVista grupoId={grupo.id} activa="periodo" />
        </div>

        <div className="cons-barra">
          <div className="cons-chips" role="group" aria-label="Filtrar estudiantes">
            <button
              type="button"
              className="cons-chip"
              aria-pressed={filtro === 'todos'}
              onClick={() => setFiltro('todos')}
            >
              Todos ({ninos.length})
            </button>
            <button
              type="button"
              className="cons-chip"
              aria-pressed={filtro === 'faltan'}
              onClick={() => setFiltro('faltan')}
            >
              Sin nota ({conteos.faltan})
            </button>
            <button
              type="button"
              className="cons-chip"
              aria-pressed={filtro === 'bajo'}
              onClick={() => setFiltro('bajo')}
            >
              En Bajo ({conteos.bajo})
            </button>
          </div>

          <div className="acciones">
            <Boton icono="descargar" onClick={descargarTodo}>
              Excel
            </Boton>
            <Boton icono="imprimir" onClick={() => window.print()}>
              Imprimir
            </Boton>
          </div>
        </div>

        {ninos.length === 0 ? (
          <Panel>
            <Vacio
              titulo={`Todavía no hay niños en ${grupo.nombre}`}
              texto="Agregue los niños del grupo para llevar sus notas."
            >
              <Boton variante="primario" icono="crear" ruta={`/docente/grupos/${encodeURIComponent(grupo.id)}`}>
                Agregar niños
              </Boton>
            </Vacio>
          </Panel>
        ) : visibles.length === 0 ? (
          <Panel>
            <Vacio titulo="Ningún niño en este filtro" texto="Pruebe ver todos los estudiantes del grupo.">
              <Boton onClick={() => setFiltro('todos')}>Ver todos</Boton>
            </Vacio>
          </Panel>
        ) : esMovil ? (
          <>
            <ul className="cons-lista-movil" aria-label={`Notas del periodo ${periodo}`}>
              {visibles.map((n) => {
                const vals = materias
                  .map((m) => buscar(n.id, m, periodo)?.valor)
                  .filter((v): v is number => typeof v === 'number');
                const prom = promediar(vals);
                const asist = asistPeriodo.de(n.id);
                const alertaFaltas = asistenciaDisponible && faltaMucho(asist, asistPeriodo.diasTomados);
                return (
                  <li key={n.id} className="cons-card-nino">
                    <div className="cons-card-nino__cabeza">
                      <Enlace
                        ruta={rutaNotas(grupo.id, `/nino/${encodeURIComponent(n.id)}`)}
                        className="cons-nino-enlace"
                      >
                        <Cara paquete={paquete} avatar={n.avatar} className="cara-d--32" />
                        <span className="cons-nino-nombre">{n.apodo}</span>
                      </Enlace>
                    </div>

                    <div className="cons-rejilla-materias">
                      {materias.map((m) => (
                        <CasillaNota
                          key={m}
                          nota={buscar(n.id, m, periodo)}
                          escala={escala}
                          apodo={n.apodo}
                          materia={m}
                          periodo={periodo}
                          etiquetaArriba={nombreCortoMateria(m)}
                          alTocar={() => abrirNota(n, m, periodo)}
                        />
                      ))}
                    </div>

                    <div className="cons-card-nino__pie">
                      <div className="cons-card-nino__bloque">
                        <span className="meta">Promedio</span>
                        {prom ? (
                          <div className="cons-prom" style={{ alignItems: 'flex-start' }}>
                            <NotaConNivel valor={prom.valor} escala={escala} />
                            <span className="cons-prom__de">
                              {prom.de === 1 ? 'de 1 materia' : `de ${prom.de} materias`}
                            </span>
                          </div>
                        ) : (
                          <span className="meta">Sin notas</span>
                        )}
                      </div>

                      <div className="cons-card-nino__bloque" style={{ alignItems: 'flex-end' }}>
                        <span className="meta">Faltas</span>
                        {asistenciaDisponible ? (
                          <button
                            type="button"
                            className={alertaFaltas ? 'cons-faltas-btn cons-faltas-btn--alerta' : 'cons-faltas-btn'}
                            aria-label={`Faltas de ${n.apodo} en periodo ${periodo}: ${asist.ausencias} ausencias y ${asist.excusas} excusas`}
                            onClick={() => abrirFaltas(n, periodo)}
                          >
                            {asist.dias.length === 0 ? '0' : `${asist.dias.length} ${asist.dias.length === 1 ? 'día' : 'días'}`}
                          </button>
                        ) : (
                          <span className="meta">Sin datos de asistencia</span>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="cons-resumen-pie">
              <strong>Promedio del grupo · Periodo {periodo}</strong>
              {promedioGeneralPeriodo ? (
                <div className="cons-grupo-controles">
                  <NotaConNivel valor={promedioGeneralPeriodo.valor} escala={escala} />
                </div>
              ) : (
                <span className="meta">Sin notas</span>
              )}
            </div>
          </>
        ) : (
          <div className="cons-tabla-wrap">
            <table className="cons-tabla">
              <thead>
                <tr>
                  <th scope="col">Estudiante</th>
                  {materias.map((m) => (
                    <th key={m} scope="col" data-materia={claveMateria(m)}>
                      {m}
                    </th>
                  ))}
                  <th scope="col">Promedio</th>
                  <th scope="col">Faltas</th>
                </tr>
              </thead>
              <tbody>
                {visibles.map((n) => {
                  const vals = materias
                    .map((m) => buscar(n.id, m, periodo)?.valor)
                    .filter((v): v is number => typeof v === 'number');
                  const prom = promediar(vals);
                  const asist = asistPeriodo.de(n.id);
                  const alertaFaltas = asistenciaDisponible && faltaMucho(asist, asistPeriodo.diasTomados);
                  return (
                    <tr key={n.id}>
                      <th scope="row">
                        <Enlace
                          ruta={rutaNotas(grupo.id, `/nino/${encodeURIComponent(n.id)}`)}
                          className="cons-nino-enlace"
                        >
                          <Cara paquete={paquete} avatar={n.avatar} className="cara-d--32" />
                          <span className="cons-nino-nombre">{n.apodo}</span>
                        </Enlace>
                      </th>
                      {materias.map((m) => (
                        <td key={m}>
                          <CasillaNota
                            nota={buscar(n.id, m, periodo)}
                            escala={escala}
                            apodo={n.apodo}
                            materia={m}
                            periodo={periodo}
                            alTocar={() => abrirNota(n, m, periodo)}
                          />
                        </td>
                      ))}
                      <td>
                        {prom ? (
                          <div className="cons-prom">
                            <NotaConNivel valor={prom.valor} escala={escala} />
                            <span className="cons-prom__de">
                              {prom.de === 1 ? 'de 1 materia' : `de ${prom.de} materias`}
                            </span>
                          </div>
                        ) : (
                          <span className="meta">Sin notas</span>
                        )}
                      </td>
                      <td>
                        {asistenciaDisponible ? (
                          <button
                            type="button"
                            className={alertaFaltas ? 'cons-faltas-btn cons-faltas-btn--alerta' : 'cons-faltas-btn'}
                            aria-label={`Faltas de ${n.apodo} en periodo ${periodo}: ${asist.ausencias} ausencias y ${asist.excusas} excusas`}
                            onClick={() => abrirFaltas(n, periodo)}
                          >
                            {asist.dias.length === 0 ? '0' : `${asist.dias.length} ${asist.dias.length === 1 ? 'día' : 'días'}`}
                          </button>
                        ) : (
                          <span className="meta">Sin datos de asistencia</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">Promedio del grupo</th>
                  {promediosMateria.map((prom, idx) => (
                    <td key={materias[idx]}>
                      {prom ? (
                        <div className="cons-prom">
                          <NotaConNivel valor={prom.valor} escala={escala} />
                        </div>
                      ) : (
                        <span className="meta">Sin notas</span>
                      )}
                    </td>
                  ))}
                  <td>
                    {promedioGeneralPeriodo ? (
                      <div className="cons-prom">
                        <NotaConNivel valor={promedioGeneralPeriodo.valor} escala={escala} />
                      </div>
                    ) : (
                      <span className="meta">Sin notas</span>
                    )}
                  </td>
                  <td>—</td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}

        <p className="cons-siee">
          El promedio es una ayuda; la nota definitiva la decide el SIEE de su colegio.
        </p>
      </div>

      <HojaImprimir
        identidad={identidad}
        grupoNombre={grupo.nombre}
        subtitulo={`Periodo ${periodo}`}
        docente={docente}
        fecha={hoy}
        escala={escala}
        columnas={['#', 'Estudiante', ...materias, 'Promedio', 'Faltas']}
        filas={filasImprimir}
        pie={pieImprimir}
      />
    </>
  );
}

// ---------------------------------------------------------------- Vista 4: Un niño

function VistaUnNino({ datos, ninoId }: { datos: DatosGrupo; ninoId: string }) {
  const {
    grupo,
    ninos,
    paquete,
    escala,
    identidad,
    hoy,
    docente,
    periodo,
    materias,
    buscar,
    asistenciaPorPeriodo,
    asistenciaDisponible,
    abrirNota,
  } = datos;
  const esMovil = useEsMovil();
  const [periodoAsistAbierto, setPeriodoAsistAbierto] = useState<number | null>(null);

  useEffect(() => {
    setPeriodoAsistAbierto(null);
  }, [ninoId]);

  const indice = ninos.findIndex((n) => n.id === ninoId);
  const nino = indice >= 0 ? ninos[indice] : undefined;
  useTitulo(nino ? `${nino.apodo} · Notas` : 'Notas');

  if (!nino) {
    return (
      <div className="cons-pantalla">
        <Encabezado titulo="Notas" volver={{ ruta: rutaNotas(grupo.id), etiqueta: 'Notas' }} />
        <Panel>
          <Vacio titulo="No se encontró este niño" texto="Vuelva a la lista del grupo para elegirlo.">
            <Boton variante="primario" ruta={rutaNotas(grupo.id)}>
              Volver a Notas
            </Boton>
          </Vacio>
        </Panel>
      </div>
    );
  }

  const anterior = indice > 0 ? ninos[indice - 1] : null;
  const siguiente = indice < ninos.length - 1 ? ninos[indice + 1] : null;

  const bajas = bajasDeNivel(nino.id, materias, periodo, buscar, escala);
  const asistActual = asistenciaPorPeriodo[periodo].de(nino.id);
  const mostrarAvisoBaja =
    asistenciaDisponible &&
    bajas.length > 0 &&
    faltaMucho(asistActual, asistenciaPorPeriodo[periodo].diasTomados);

  const descargarNino = () => {
    const hojaNotas: Hoja = {
      nombre: nino.apodo,
      filas: [
        ['Materia', 'Periodo 1', 'Periodo 2', 'Periodo 3', 'Periodo 4', 'Promedio', 'Nivel'],
        ...materias.map((m) => {
          const vals = PERIODOS.map((p) => buscar(nino.id, m, p)?.valor);
          const prom = promediar(vals.filter((v): v is number => typeof v === 'number'));
          const des = prom ? desempenoDe(prom.valor, escala) : null;
          return [
            m,
            ...vals.map((v) => (typeof v === 'number' ? v : '')),
            prom ? prom.valor : '',
            des ? des.etiqueta : '',
          ];
        }),
      ],
    };
    const hojaAsistNino: Hoja = asistenciaDisponible
      ? {
          nombre: 'Asistencia',
          filas: [
            ['Periodo', 'Ausencias', 'Excusas'],
            ...PERIODOS.map((p) => {
              const a = asistenciaPorPeriodo[p].de(nino.id);
              return [`Periodo ${p}`, a.ausencias, a.excusas];
            }),
          ],
        }
      : { nombre: 'Asistencia', filas: [['Estado'], ['Sin datos de asistencia']] };

    descargarHojas(`Notas ${nino.apodo} ${grupo.nombre}`, [hojaNotas, hojaAsistNino, hojaEscala(escala)]);
  };

  const filasImprimir: FilaImprimir[] = materias.map((m) => {
    const vals = PERIODOS.map((p) => buscar(nino.id, m, p)?.valor);
    const prom = promediar(vals.filter((v): v is number => typeof v === 'number'));
    return {
      clave: m,
      celdas: [
        m,
        ...vals.map((v) => (typeof v === 'number' ? formatearNota(v, ',') : '—')),
        prom ? formatearNota(prom.valor, ',') : '—',
      ],
    };
  });

  const diasAbiertos =
    periodoAsistAbierto !== null ? asistenciaPorPeriodo[periodoAsistAbierto].de(nino.id).dias : [];

  return (
    <>
      <div className="cons-pantalla no-imprimir">
        <Encabezado
          titulo="Notas"
          meta={grupo.nombre}
          volver={{ ruta: rutaNotas(grupo.id), etiqueta: 'Notas' }}
        />

        <div className="cons-nino-cabeza">
          <div className="cons-nino-quien">
            <Cara paquete={paquete} avatar={nino.avatar} className="cara-d--40" />
            <div>
              <h2>{nino.apodo}</h2>
              <p className="meta">
                Estudiante {indice + 1} de {ninos.length}
              </p>
            </div>
          </div>

          <div className="acciones">
            <Boton
              icono="anterior"
              disabled={!anterior}
              onClick={() => anterior && navegar(rutaNotas(grupo.id, `/nino/${encodeURIComponent(anterior.id)}`))}
            >
              Anterior
            </Boton>
            <Boton
              icono="siguiente"
              disabled={!siguiente}
              onClick={() => siguiente && navegar(rutaNotas(grupo.id, `/nino/${encodeURIComponent(siguiente.id)}`))}
            >
              Siguiente
            </Boton>
          </div>
        </div>

        {mostrarAvisoBaja && (
          <p className="nota" role="status">
            {textoBajaYAsistencia(bajas, asistActual)}
          </p>
        )}

        <div className="acciones">
          <Boton icono="imprimir" onClick={() => window.print()}>
            Imprimir
          </Boton>
          <Boton icono="descargar" onClick={descargarNino}>
            Excel
          </Boton>
          <Boton
            variante="primario"
            icono="documento"
            ruta={`/docente/grupos/${encodeURIComponent(grupo.id)}/informe`}
          >
            Abrir su informe
          </Boton>
        </div>

        {esMovil ? (
          <ul className="cons-lista-movil" aria-label={`Notas de ${nino.apodo}`}>
            {materias.map((m) => {
              const vals = PERIODOS.map((p) => buscar(nino.id, m, p)?.valor).filter(
                (v): v is number => typeof v === 'number',
              );
              const prom = promediar(vals);
              return (
                <li key={m} className="cons-card-nino" data-materia={claveMateria(m)}>
                  <div className="cons-card-nino__cabeza">
                    <h3 className="cons-materia-card__titulo">{m}</h3>
                  </div>
                  <div className="cons-rejilla-4">
                    {PERIODOS.map((p) => (
                      <CasillaNota
                        key={p}
                        nota={buscar(nino.id, m, p)}
                        escala={escala}
                        apodo={nino.apodo}
                        materia={m}
                        periodo={p}
                        etiquetaArriba={`P${p}`}
                        activa={p === periodo}
                        alTocar={() => abrirNota(nino, m, p)}
                      />
                    ))}
                  </div>
                  <div className="cons-card-nino__pie">
                    <span className="meta">Promedio</span>
                    {prom ? (
                      <div className="cons-grupo-controles">
                        <NotaConNivel valor={prom.valor} escala={escala} />
                        <span className="cons-prom__de">
                          {prom.de === 1 ? '(de 1 periodo)' : `(de ${prom.de} periodos)`}
                        </span>
                      </div>
                    ) : (
                      <span className="meta">Sin notas</span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="cons-tabla-wrap">
            <table className="cons-tabla">
              <thead>
                <tr>
                  <th scope="col">Materia</th>
                  {PERIODOS.map((p) => (
                    <th key={p} scope="col" className={p === periodo ? 'cons-col--activa' : undefined}>
                      Periodo {p}
                    </th>
                  ))}
                  <th scope="col">Promedio</th>
                </tr>
              </thead>
              <tbody>
                {materias.map((m) => {
                  const vals = PERIODOS.map((p) => buscar(nino.id, m, p)?.valor).filter(
                    (v): v is number => typeof v === 'number',
                  );
                  const prom = promediar(vals);
                  return (
                    <tr key={m}>
                      <th scope="row">{m}</th>
                      {PERIODOS.map((p) => (
                        <td key={p} className={p === periodo ? 'cons-col--activa' : undefined}>
                          <CasillaNota
                            nota={buscar(nino.id, m, p)}
                            escala={escala}
                            apodo={nino.apodo}
                            materia={m}
                            periodo={p}
                            activa={p === periodo}
                            alTocar={() => abrirNota(nino, m, p)}
                          />
                        </td>
                      ))}
                      <td>
                        {prom ? (
                          <div className="cons-prom">
                            <NotaConNivel valor={prom.valor} escala={escala} />
                            <span className="cons-prom__de">
                              {prom.de === 1 ? '(de 1 periodo)' : `(de ${prom.de} periodos)`}
                            </span>
                          </div>
                        ) : (
                          <span className="meta">Sin notas</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <p className="cons-siee">
          El promedio es una ayuda; la nota definitiva la decide el SIEE de su colegio.
        </p>

        <Panel titulo="Asistencia">
          {!asistenciaDisponible ? (
            <p className="meta">Sin datos de asistencia</p>
          ) : (
            <>
              <div className="cons-asist-bloques">
                {PERIODOS.map((p) => {
                  const a = asistenciaPorPeriodo[p].de(nino.id);
                  const abierto = periodoAsistAbierto === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      className="cons-asist-bloque"
                      aria-expanded={abierto}
                      onClick={() => setPeriodoAsistAbierto(abierto ? null : p)}
                    >
                      <span className="cons-asist-bloque__titulo">Periodo {p}</span>
                      <span className="meta">
                        {a.ausencias} {a.ausencias === 1 ? 'ausencia' : 'ausencias'} · {a.excusas}{' '}
                        {a.excusas === 1 ? 'excusa' : 'excusas'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {periodoAsistAbierto !== null && (
                diasAbiertos.length === 0 ? (
                  <p className="meta">Sin ausencias ni excusas en el periodo {periodoAsistAbierto}.</p>
                ) : (
                  <ul className="cons-asist-dias" aria-label={`Días del periodo ${periodoAsistAbierto}`}>
                    {diasAbiertos.map((d) => (
                      <li key={`${d.fecha}-${d.estado}`} className="cons-asist-dia">
                        <span>{fechaCorta(d.fecha)}</span>
                        <span
                          className={
                            d.estado === 'ausente'
                              ? 'reg-insignia reg-insignia--peligro'
                              : 'reg-insignia reg-insignia--aviso'
                          }
                        >
                          {d.estado === 'ausente' ? 'Ausencia' : 'Excusa'}
                        </span>
                      </li>
                    ))}
                  </ul>
                )
              )}
            </>
          )}
        </Panel>
      </div>

      <HojaImprimir
        identidad={identidad}
        grupoNombre={grupo.nombre}
        subtitulo={`Estudiante: ${nino.apodo}`}
        docente={docente}
        fecha={hoy}
        escala={escala}
        columnas={['Materia', 'Periodo 1', 'Periodo 2', 'Periodo 3', 'Periodo 4', 'Promedio']}
        filas={filasImprimir}
      />
    </>
  );
}

// ---------------------------------------------------------------- Transición (solo dimensiones, sin notas)

function leerDimensionesLocales(grupoId: string, desde: string): Record<string, RegistroDimensiones> {
  try {
    const todo = JSON.parse(localStorage.getItem(LLAVE_OBS_LOCAL) ?? '{}') as Record<
      string,
      Record<string, string>
    >;
    const bloque = todo[`${grupoId}|${desde}`] ?? {};
    const mapa: Record<string, RegistroDimensiones> = {};
    for (const [k, v] of Object.entries(bloque)) {
      if (!k.startsWith('dim:')) continue;
      const reg = leerRegistroDimensiones(v);
      if (Object.keys(reg).length > 0) mapa[k.slice(4)] = reg;
    }
    return mapa;
  } catch {
    return {};
  }
}

function VistaTransicion({
  grupo,
  grupos,
  ninos,
  paquete,
  ano,
  periodo,
  periodos,
  alCambiarPeriodo,
  asistenciaPorPeriodo,
  asistenciaDisponible,
}: {
  grupo: GrupoDoc;
  grupos: GrupoDoc[];
  ninos: Nino[];
  paquete: Paquete;
  ano: number;
  periodo: number;
  periodos: Record<string, { desde: string; hasta: string }>;
  alCambiarPeriodo: (p: number) => void;
  asistenciaPorPeriodo: Record<number, AsistenciaPeriodo>;
  asistenciaDisponible: boolean;
}) {
  useTitulo(`Avance · ${grupo.nombre}`);
  const [dimAbierta, setDimAbierta] = useState<{ nino: Nino; dimension: DimensionTransicion } | null>(null);
  const [faltasNino, setFaltasNino] = useState<Nino | null>(null);
  const rango = periodos[String(periodo)] ?? periodos['1'];

  const dimCarga = useCarga(
    () => cargarDimensionesGrupo(grupo.id, ano, periodo, leerDimensionesLocales(grupo.id, rango.desde)),
    `cons-dim-${grupo.id}-${ano}-${periodo}`,
  );

  const rutaInforme = `/docente/grupos/${encodeURIComponent(grupo.id)}/informe`;
  const asistPeriodo = asistenciaPorPeriodo[periodo];

  return (
    <div className="cons-pantalla">
      <Encabezado
        titulo="Avance"
        meta={grupo.nombre}
        volver={
          grupos.length > 1
            ? { ruta: '/docente/notas', etiqueta: 'Grupos' }
            : { ruta: `/docente/grupos/${encodeURIComponent(grupo.id)}`, etiqueta: `Grupo ${grupo.nombre}` }
        }
      />

      <SelectorGrupos grupos={grupos} actualId={grupo.id} />

      <div className="cons-barra">
        <SelectorPeriodo periodo={periodo} alCambiar={alCambiarPeriodo} />
        <Boton variante="primario" icono="documento" ruta={rutaInforme}>
          Abrir el informe
        </Boton>
      </div>

      <Cargado carga={dimCarga}>
        {(res) =>
          ninos.length === 0 ? (
            <Panel>
              <Vacio
                titulo={`Todavía no hay niños en ${grupo.nombre}`}
                texto="Agregue los niños del grupo para describir su avance."
              >
                <Boton variante="primario" icono="crear" ruta={`/docente/grupos/${encodeURIComponent(grupo.id)}`}>
                  Agregar niños
                </Boton>
              </Vacio>
            </Panel>
          ) : (
            <ul className="cons-lista-movil" aria-label="Avance por dimensiones">
              {ninos.map((n) => {
                const reg = res.porNino[n.id] ?? {};
                const asist = asistPeriodo.de(n.id);
                return (
                  <li key={n.id} className="cons-card-nino">
                    <div className="cons-card-nino__cabeza">
                      <span className="cons-nino-enlace">
                        <Cara paquete={paquete} avatar={n.avatar} className="cara-d--32" />
                        <span className="cons-nino-nombre">{n.apodo}</span>
                      </span>
                      {asistenciaDisponible ? (
                        <button
                          type="button"
                          className="cons-faltas-btn"
                          aria-label={`Faltas de ${n.apodo} en periodo ${periodo}: ${asist.ausencias} ausencias y ${asist.excusas} excusas`}
                          onClick={() => setFaltasNino(n)}
                        >
                          {asist.dias.length === 0
                            ? 'Sin faltas'
                            : `${asist.dias.length} ${asist.dias.length === 1 ? 'falta' : 'faltas'}`}
                        </button>
                      ) : (
                        <span className="meta">Sin datos de asistencia</span>
                      )}
                    </div>

                    <div className="cons-dim-rejilla">
                      {DIMENSIONES_TRANSICION.map((dim) => {
                        const entrada = reg[dim.id];
                        const descrita = Boolean(
                          entrada && (entrada.frases.length > 0 || entrada.libre.trim().length > 0),
                        );
                        return (
                          <button
                            key={dim.id}
                            type="button"
                            className={descrita ? 'cons-dim-btn cons-dim-btn--lista' : 'cons-dim-btn'}
                            aria-label={`${dim.nombre} de ${n.apodo}: ${descrita ? 'Descrita' : 'Por describir'}`}
                            onClick={() => setDimAbierta({ nino: n, dimension: dim })}
                          >
                            <span className="cons-dim-btn__nombre">{dim.nombre}</span>
                            <span className="cons-dim-btn__estado">
                              {descrita && <Icono nombre="animo" tam={16} />}
                              {descrita ? 'Descrita' : 'Por describir'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </li>
                );
              })}
            </ul>
          )
        }
      </Cargado>

      {dimAbierta && (
        <DetalleDimension
          nino={dimAbierta.nino}
          dimension={dimAbierta.dimension}
          entrada={dimCarga.datos?.porNino[dimAbierta.nino.id]?.[dimAbierta.dimension.id]}
          rutaInforme={rutaInforme}
          alCerrar={() => setDimAbierta(null)}
        />
      )}

      {faltasNino && (
        <DetalleFaltas
          nino={faltasNino}
          periodo={periodo}
          asistencia={asistPeriodo.de(faltasNino.id)}
          alCerrar={() => setFaltasNino(null)}
        />
      )}
    </div>
  );
}
