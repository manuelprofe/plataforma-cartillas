// Armador de fichas imprimibles (tanda 1): el docente elige materia, grado, tema del pensum,
// tipo de ficha y opciones mientras ve la hoja carta en vivo, y la imprime o la descarga en PDF.
// No guarda datos nuevos del niño ni crea migraciones: el apodo sale del grupo solo para imprimir.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Boton, Encabezado, Panel } from '../../adultos/base';
import { Cargado, useCarga, useTitulo } from '../../adultos/comun';
import { cargarGrupos, cargarNinos, type GrupoDoc, type Nino } from '../../adultos/docente';
import { Icono } from '../../adultos/Icono';
import { cartillaMateriales } from '../../materiales/datos';
import { elegirPensum, nombreUnidad, porPeriodo, usePensumElegido } from '../../pensum/datos';
import { ElegirPensum } from '../../pensum/ElegirPensum';
import { cargarPaqueteFichas, resolverContextoTema, type PaqueteCartillaFichas } from './fuentes';
import { generarFicha, LAMINAS_COLOREAR, sugerirOpciones, tiposDeMateria } from './generador';
import { HojaFicha } from './HojaFicha';
import { descargarPdfFicha } from './pdf';
import { tomarTemaPendienteFichas } from './ruta';
import type {
  ContextoTema,
  Dificultad,
  FormatoOperacion,
  MateriaFicha,
  ModoColorear,
  ModoGuia,
  ModoIngles,
  ModoLetras,
  OpcionesFicha,
  OperacionMate,
  TipoFichaId,
} from './tipos';
import './fichas.css';

const VOLVER = { ruta: '/docente/planear', etiqueta: 'Planear' };

function GrupoBotones<T extends string | number>({
  etiqueta,
  valores,
  valor,
  elegir,
  texto,
}: {
  etiqueta: string;
  valores: readonly T[];
  valor: T;
  elegir: (v: T) => void;
  texto: (v: T) => string;
}) {
  return (
    <div className="armar-opciones" role="group" aria-label={etiqueta}>
      {valores.map((v) => (
        <button
          key={String(v)}
          type="button"
          className="boton boton--secundario"
          aria-pressed={valor === v}
          onClick={() => elegir(v)}
        >
          {texto(v)}
        </button>
      ))}
    </div>
  );
}

function CasillaFicha({
  id,
  etiqueta,
  detalle,
  marcado,
  alCambiar,
}: {
  id: string;
  etiqueta: string;
  detalle?: string;
  marcado: boolean;
  alCambiar: (v: boolean) => void;
}) {
  return (
    <label className="ficha-casilla" htmlFor={id}>
      <span className="casilla">
        <input id={id} type="checkbox" checked={marcado} onChange={(e) => alCambiar(e.target.checked)} />
        <span className="casilla__caja" aria-hidden="true">
          <Icono nombre="marca" tam={16} />
        </span>
      </span>
      <span className="ficha-casilla__texto">
        <strong>{etiqueta}</strong>
        {detalle && <span className="meta">{detalle}</span>}
      </span>
    </label>
  );
}

function defaultTipoParaMateria(materia: MateriaFicha): TipoFichaId {
  return tiposDeMateria(materia)[0]?.id ?? 'sumas-restas';
}

export function ArmadorFichas() {
  useTitulo('Armar una ficha');
  const cartilla = usePensumElegido(cartillaMateriales());
  const carga = useCarga<PaqueteCartillaFichas>(() => cargarPaqueteFichas(cartilla), `fichas-paquete-${cartilla}`);

  const [pestanaMovil, setPestanaMovil] = useState<'opciones' | 'previa'>('opciones');
  const [claveTema, setClaveTema] = useState<string>(() => tomarTemaPendienteFichas() ?? '');
  const [contexto, setContexto] = useState<ContextoTema | null>(null);
  const [tipo, setTipo] = useState<TipoFichaId>('sumas-restas');
  const [opciones, setOpciones] = useState<OpcionesFicha>(() =>
    sugerirOpciones(
      {
        cartillaId: cartilla,
        materia: 'Matemáticas',
        grado: 1,
        gradoNombre: '1.°',
        tituloTema: '',
        unidadId: 'u1',
        temasPensum: [],
        palabras: [],
      },
      'sumas-restas',
      1,
    ),
  );

  // "Una por niño": solo lee los apodos del grupo del docente, sin guardar ninguna hoja.
  const [unaPorNino, setUnaPorNino] = useState(false);
  const [grupos, setGrupos] = useState<GrupoDoc[] | null>(null);
  const [grupoId, setGrupoId] = useState('');
  const [ninos, setNinos] = useState<Nino[]>([]);
  const [cargandoNinos, setCargandoNinos] = useState(false);
  const [indicePreviaNino, setIndicePreviaNino] = useState(0);

  const [descargandoPdf, setDescargandoPdf] = useState(false);
  const [aviso, setAviso] = useState('');

  // Al cambiar de cartilla, se selecciona automáticamente su primera unidad (o el tema pendiente) y su primer tipo.
  const cartillaPrevia = useRef(cartilla);
  useEffect(() => {
    if (!carga.datos) return;
    const { pensum, temasListos } = carga.datos;
    const cambioCartilla = cartillaPrevia.current !== cartilla;
    cartillaPrevia.current = cartilla;

    const claveValida =
      !cambioCartilla &&
      claveTema &&
      ((claveTema.startsWith('p:') && pensum.unidades.some((u) => `p:${u.id}` === claveTema)) ||
        (claveTema.startsWith('m:') && temasListos.some((t) => `m:${t.id}` === claveTema)));

    if (!claveValida) {
      const primeraUnidad = pensum.unidades[0];
      const nuevaClave =
        pensum.materia === 'Inglés' && temasListos[0]
          ? `m:${temasListos[0].id}`
          : primeraUnidad
            ? `p:${primeraUnidad.id}`
            : '';
      setClaveTema(nuevaClave);
    }

    const mat = (['Matemáticas', 'Español', 'Inglés', 'Artística'].includes(pensum.materia)
      ? pensum.materia
      : 'Matemáticas') as MateriaFicha;
    const tiposMat = tiposDeMateria(mat);
    if (!tiposMat.some((t) => t.id === tipo)) {
      setTipo(defaultTipoParaMateria(mat));
    }
  }, [carga.datos, cartilla, claveTema, tipo]);

  // Resuelve las palabras y temas vivos del paquete cada vez que cambia la cartilla o el tema.
  useEffect(() => {
    if (!carga.datos || !claveTema) return;
    let vivo = true;
    void resolverContextoTema(carga.datos, claveTema).then((ctx) => {
      if (!vivo) return;
      setContexto(ctx);
      setOpciones((prev) => {
        const sug = sugerirOpciones(ctx, tipo, 1);
        return {
          ...sug,
          ahorrarTinta: prev.ahorrarTinta,
          conRespuestas: prev.conRespuestas,
        };
      });
    });
    return () => {
      vivo = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [carga.datos, claveTema]);

  // Al cambiar el tipo de ficha dentro de la misma materia, ajusta las opciones sugeridas manteniendo tinta y respuestas.
  const elegirTipo = (nuevoTipo: TipoFichaId) => {
    setTipo(nuevoTipo);
    setAviso('');
    if (contexto) {
      setOpciones((prev) => {
        const sug = sugerirOpciones(contexto, nuevoTipo, 1);
        return {
          ...sug,
          ahorrarTinta: prev.ahorrarTinta,
          conRespuestas: prev.conRespuestas,
        };
      });
    }
  };

  // Carga los grupos del docente solo si activa "Una por niño".
  useEffect(() => {
    if (!unaPorNino || grupos !== null) return;
    let vivo = true;
    void cargarGrupos()
      .then((lista) => {
        if (!vivo) return;
        setGrupos(lista);
        if (lista[0]) setGrupoId(lista[0].id);
      })
      .catch(() => {
        if (vivo) setGrupos([]);
      });
    return () => {
      vivo = false;
    };
  }, [unaPorNino, grupos]);

  // Carga los apodos activos del grupo elegido.
  useEffect(() => {
    if (!unaPorNino || !grupoId) {
      setNinos([]);
      return;
    }
    let vivo = true;
    setCargandoNinos(true);
    void cargarNinos(grupoId)
      .then((lista) => {
        if (!vivo) return;
        setNinos(lista.filter((n) => !n.archivado_en));
        setIndicePreviaNino(0);
      })
      .catch(() => {
        if (vivo) setNinos([]);
      })
      .finally(() => {
        if (vivo) setCargandoNinos(false);
      });
    return () => {
      vivo = false;
    };
  }, [unaPorNino, grupoId]);

  const ficha = useMemo(() => {
    if (!contexto) return null;
    return generarFicha(contexto, tipo, opciones);
  }, [contexto, tipo, opciones]);

  const apodosParaImprimir = useMemo<(string | undefined)[]>(() => {
    if (unaPorNino && ninos.length > 0 && !opciones.conRespuestas) {
      return ninos.map((n) => n.apodo);
    }
    return [undefined];
  }, [unaPorNino, ninos, opciones.conRespuestas]);

  const cambiarOpcion = <K extends keyof OpcionesFicha>(clave: K, valor: OpcionesFicha[K]) => {
    setOpciones((prev) => ({ ...prev, [clave]: valor }));
    setAviso('');
  };

  const otraIgual = () => {
    setOpciones((prev) => ({ ...prev, semilla: prev.semilla + 1 }));
    setAviso('Listo: se generaron ejercicios nuevos manteniendo sus opciones.');
  };

  const imprimir = () => {
    setAviso('');
    window.print();
  };

  const bajarPdf = async () => {
    if (!ficha) return;
    setDescargandoPdf(true);
    setAviso('');
    try {
      await descargarPdfFicha(ficha, apodosParaImprimir);
      setAviso(
        apodosParaImprimir.length > 1
          ? `PDF carta descargado con ${apodosParaImprimir.length} hojas, una por niño.`
          : 'PDF carta descargado y listo para imprimir en blanco y negro.',
      );
    } catch {
      setAviso('No pudimos armar el PDF directo en este navegador, así que puede usar el botón Imprimir y elegir Guardar como PDF.');
    } finally {
      setDescargandoPdf(false);
    }
  };

  const etiquetaOtraIgual =
    contexto?.materia === 'Matemáticas' ? 'Otra igual con números nuevos' : 'Otra igual con ejercicios nuevos';

  const apodoPrevia =
    unaPorNino && ninos.length > 0 && !opciones.conRespuestas
      ? ninos[Math.min(indicePreviaNino, ninos.length - 1)]?.apodo
      : undefined;

  return (
    <div className="fichas-pantalla">
      <div className="no-imprimir">
        <Encabezado
          titulo="Armar una ficha"
          meta="Elija el tema del pensum, el tipo de ficha y sus opciones para imprimir o descargar en hoja carta"
          volver={VOLVER}
          ilustracion="planear"
        />

        {/* En celular (< 1024 px): pestañas táctiles entre Opciones y Vista previa para evitar desbordes */}
        <div className="fichas-tabs-movil" role="tablist" aria-label="Vista del armador de fichas">
          <button
            type="button"
            role="tab"
            aria-selected={pestanaMovil === 'opciones'}
            className={`fichas-tab${pestanaMovil === 'opciones' ? ' fichas-tab--activa' : ''}`}
            onClick={() => setPestanaMovil('opciones')}
          >
            1. Opciones
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={pestanaMovil === 'previa'}
            className={`fichas-tab${pestanaMovil === 'previa' ? ' fichas-tab--activa' : ''}`}
            onClick={() => setPestanaMovil('previa')}
          >
            2. Vista previa
          </button>
        </div>

        <Cargado carga={carga}>
          {({ catalogo, pensum, temasListos }) => {
            const materiaActual = (['Matemáticas', 'Español', 'Inglés', 'Artística'].includes(pensum.materia)
              ? pensum.materia
              : 'Matemáticas') as MateriaFicha;
            const tiposDisponibles = tiposDeMateria(materiaActual);
            const periodos = porPeriodo(pensum);

            return (
              <div className="fichas-rejilla">
                {/* Columna de controles */}
                <div className={`fichas-controles${pestanaMovil === 'previa' ? ' fichas-oculto-movil' : ''}`}>
                  <Panel titulo="1. Materia, grado y tema">
                    <ElegirPensum catalogo={catalogo} valor={cartilla} elegir={elegirPensum} />
                    <div className="campo">
                      <label htmlFor="ficha-tema">Tema del pensum</label>
                      <select
                        id="ficha-tema"
                        className="fichas-select"
                        value={claveTema}
                        onChange={(e) => setClaveTema(e.target.value)}
                      >
                        {temasListos.length > 0 && (
                          <optgroup label="Temas con vocabulario y láminas listas">
                            {temasListos.map((t) => (
                              <option key={`m:${t.id}`} value={`m:${t.id}`}>
                                {t.nombre} ({t.titulo})
                              </option>
                            ))}
                          </optgroup>
                        )}
                        {periodos.map((per) => (
                          <optgroup
                            key={per.numero}
                            label={`Periodo ${per.numero}${per.titulo ? ` · ${per.titulo}` : ''}`}
                          >
                            {per.unidades.map((u) => (
                              <option key={`p:${u.id}`} value={`p:${u.id}`}>
                                {u.eje ? u.titulo : nombreUnidad(u)}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>
                  </Panel>

                  <Panel titulo="2. Tipo de ficha">
                    <div className="fichas-tipos" role="group" aria-label="Tipo de ficha">
                      {tiposDisponibles.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          className="fichas-tipo-btn"
                          aria-pressed={tipo === t.id}
                          onClick={() => elegirTipo(t.id)}
                        >
                          <strong>{t.nombre}</strong>
                          <span>{t.descripcion}</span>
                        </button>
                      ))}
                    </div>
                  </Panel>

                  <Panel titulo="3. Opciones de la ficha">
                    {tipo === 'trazar-numeros' && (
                      <>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Rango de números</span>
                          <GrupoBotones
                            etiqueta="Rango de números"
                            valores={[9, 10, 20] as const}
                            valor={opciones.rangoMax <= 9 ? 9 : opciones.rangoMax <= 10 ? 10 : 20}
                            elegir={(v) => {
                              cambiarOpcion('rangoMin', v === 9 ? 0 : 1);
                              cambiarOpcion('rangoMax', v);
                            }}
                            texto={(v) => (v === 9 ? '0 al 9' : v === 10 ? '1 al 10' : '1 al 20')}
                          />
                        </div>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Filas en la hoja</span>
                          <GrupoBotones
                            etiqueta="Cantidad de filas"
                            valores={[3, 4, 5] as const}
                            valor={Math.min(5, Math.max(3, opciones.cantidad))}
                            elegir={(v) => cambiarOpcion('cantidad', v)}
                            texto={(v) => `${v} números`}
                          />
                        </div>
                        <CasillaFicha
                          id="opt-dibujos-num"
                          etiqueta="Con dibujos y puntos de conteo"
                          marcado={opciones.conDibujos}
                          alCambiar={(v) => cambiarOpcion('conDibujos', v)}
                        />
                        <CasillaFicha
                          id="opt-renglon-num"
                          etiqueta="Dejar renglón libre para practicar"
                          marcado={opciones.renglonLibre}
                          alCambiar={(v) => cambiarOpcion('renglonLibre', v)}
                        />
                      </>
                    )}

                    {tipo === 'contar-escribir' && (
                      <>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Contar hasta</span>
                          <GrupoBotones
                            etiqueta="Rango para contar"
                            valores={[5, 10, 12] as const}
                            valor={opciones.rangoMax <= 5 ? 5 : opciones.rangoMax <= 10 ? 10 : 12}
                            elegir={(v) => cambiarOpcion('rangoMax', v)}
                            texto={(v) => `Hasta ${v}`}
                          />
                        </div>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Cantidad de recuadros</span>
                          <GrupoBotones
                            etiqueta="Cantidad de ejercicios"
                            valores={[4, 6, 8] as const}
                            valor={opciones.cantidad <= 4 ? 4 : opciones.cantidad <= 6 ? 6 : 8}
                            elegir={(v) => cambiarOpcion('cantidad', v)}
                            texto={(v) => `${v} recuadros`}
                          />
                        </div>
                        <CasillaFicha
                          id="opt-dibujos-contar"
                          etiqueta="Usar dibujos de objetos"
                          detalle="Si lo desmarca, usa círculos sencillos para contar."
                          marcado={opciones.conDibujos}
                          alCambiar={(v) => cambiarOpcion('conDibujos', v)}
                        />
                      </>
                    )}

                    {tipo === 'sumas-restas' && (
                      <>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Operación</span>
                          <GrupoBotones<OperacionMate>
                            etiqueta="Tipo de operación"
                            valores={['suma', 'resta', 'mixta']}
                            valor={opciones.operacion}
                            elegir={(v) => cambiarOpcion('operacion', v)}
                            texto={(v) => (v === 'suma' ? 'Sumas' : v === 'resta' ? 'Restas' : 'Sumas y restas')}
                          />
                        </div>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Rango</span>
                          <GrupoBotones
                            etiqueta="Rango numérico"
                            valores={[10, 20, 99] as const}
                            valor={opciones.rangoMax <= 10 ? 10 : opciones.rangoMax <= 20 ? 20 : 99}
                            elegir={(v) => cambiarOpcion('rangoMax', v)}
                            texto={(v) => `Hasta ${v}`}
                          />
                        </div>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Presentación</span>
                          <GrupoBotones<FormatoOperacion>
                            etiqueta="Formato de las operaciones"
                            valores={['horizontal', 'columna']}
                            valor={opciones.formatoOperacion}
                            elegir={(v) => cambiarOpcion('formatoOperacion', v)}
                            texto={(v) => (v === 'horizontal' ? 'Horizontal' : 'En columna')}
                          />
                        </div>
                        {opciones.rangoMax > 20 && (
                          <div className="fichas-grupo">
                            <span className="fichas-etiqueta">Dificultad</span>
                            <GrupoBotones<Dificultad>
                              etiqueta="Dificultad"
                              valores={['media', 'alta']}
                              valor={opciones.dificultad === 'alta' ? 'alta' : 'media'}
                              elegir={(v) => cambiarOpcion('dificultad', v)}
                              texto={(v) => (v === 'alta' ? 'Con llevar o prestar' : 'Sin llevar')}
                            />
                          </div>
                        )}
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Cantidad de ejercicios</span>
                          <GrupoBotones
                            etiqueta="Cantidad de ejercicios"
                            valores={[6, 8, 12, 16] as const}
                            valor={
                              opciones.cantidad <= 6
                                ? 6
                                : opciones.cantidad <= 8
                                  ? 8
                                  : opciones.cantidad <= 12
                                    ? 12
                                    : 16
                            }
                            elegir={(v) => cambiarOpcion('cantidad', v)}
                            texto={(v) => String(v)}
                          />
                        </div>
                        {opciones.rangoMax <= 10 && opciones.formatoOperacion === 'horizontal' && (
                          <CasillaFicha
                            id="opt-dibujos-op"
                            etiqueta="Con dibujos para los más pequeños"
                            detalle="Muestra objetos pequeños para juntar o tachar (hasta 6 ejercicios por hoja)."
                            marcado={opciones.conDibujos}
                            alCambiar={(v) => cambiarOpcion('conDibujos', v)}
                          />
                        )}
                      </>
                    )}

                    {tipo === 'trazar-letras' && (
                      <>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Letras a practicar</span>
                          <GrupoBotones<ModoLetras>
                            etiqueta="Conjunto de letras"
                            valores={['vocales', 'tema', 'abecedario']}
                            valor={opciones.modoLetras}
                            elegir={(v) => cambiarOpcion('modoLetras', v)}
                            texto={(v) => (v === 'vocales' ? 'Vocales' : v === 'tema' ? 'Del tema' : 'Abecedario')}
                          />
                        </div>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Forma de la letra</span>
                          <GrupoBotones<Dificultad>
                            etiqueta="Mayúsculas y minúsculas"
                            valores={['basica', 'media']}
                            valor={opciones.dificultad === 'basica' ? 'basica' : 'media'}
                            elegir={(v) => cambiarOpcion('dificultad', v)}
                            texto={(v) => (v === 'basica' ? 'Solo minúsculas' : 'Mayúscula y minúscula')}
                          />
                        </div>
                        <CasillaFicha
                          id="opt-dibujos-letras"
                          etiqueta="Con dibujo guía al inicio"
                          marcado={opciones.conDibujos}
                          alCambiar={(v) => cambiarOpcion('conDibujos', v)}
                        />
                        <CasillaFicha
                          id="opt-renglon-letras"
                          etiqueta="Dejar renglón libre al final"
                          marcado={opciones.renglonLibre}
                          alCambiar={(v) => cambiarOpcion('renglonLibre', v)}
                        />
                      </>
                    )}

                    {tipo === 'silaba-inicial' && (
                      <div className="fichas-grupo">
                        <span className="fichas-etiqueta">Dificultad</span>
                        <GrupoBotones<Dificultad>
                          etiqueta="Dificultad"
                          valores={['basica', 'media', 'alta']}
                          valor={opciones.dificultad}
                          elegir={(v) => cambiarOpcion('dificultad', v)}
                          texto={(v) =>
                            v === 'basica' ? '5 dibujos' : v === 'media' ? '6 dibujos' : 'Con palabra para completar'
                          }
                        />
                      </div>
                    )}

                    {tipo === 'vocabulario-ingles' && (
                      <>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Actividad</span>
                          <GrupoBotones<ModoIngles>
                            etiqueta="Actividad de vocabulario"
                            valores={['trazar-unir', 'trazar', 'unir']}
                            valor={opciones.modoIngles}
                            elegir={(v) => cambiarOpcion('modoIngles', v)}
                            texto={(v) => (v === 'trazar-unir' ? 'Trazar y unir' : v === 'trazar' ? 'Solo trazar' : 'Solo unir')}
                          />
                        </div>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Cantidad de palabras</span>
                          <GrupoBotones
                            etiqueta="Cantidad de palabras"
                            valores={[4, 5, 6] as const}
                            valor={Math.min(6, Math.max(4, opciones.cantidad))}
                            elegir={(v) => cambiarOpcion('cantidad', v)}
                            texto={(v) => `${v} palabras`}
                          />
                        </div>
                        {opciones.modoIngles === 'trazar' && (
                          <CasillaFicha
                            id="opt-renglon-en"
                            etiqueta="Incluir renglón libre debajo"
                            marcado={opciones.renglonLibre}
                            alCambiar={(v) => cambiarOpcion('renglonLibre', v)}
                          />
                        )}
                      </>
                    )}

                    {tipo === 'dibujar-guia' && (
                      <>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Tipo de guía</span>
                          <GrupoBotones<ModoGuia>
                            etiqueta="Tipo de guía de dibujo"
                            valores={['cuadricula', 'simetria', 'puntos']}
                            valor={opciones.modoGuia}
                            elegir={(v) => cambiarOpcion('modoGuia', v)}
                            texto={(v) =>
                              v === 'cuadricula' ? 'Cuadrícula' : v === 'simetria' ? 'Mitad simétrica' : 'Punto a punto'
                            }
                          />
                        </div>
                        <CasillaFicha
                          id="opt-renglon-guia"
                          etiqueta="Agregar renglón para nombrar el dibujo"
                          marcado={opciones.renglonLibre}
                          alCambiar={(v) => cambiarOpcion('renglonLibre', v)}
                        />
                      </>
                    )}

                    {tipo === 'colorear' && (
                      <>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Qué colorear</span>
                          <GrupoBotones<ModoColorear>
                            etiqueta="Qué colorear"
                            valores={['lamina', 'objetos']}
                            valor={opciones.modoColorear}
                            elegir={(v) => cambiarOpcion('modoColorear', v)}
                            texto={(v) => (v === 'lamina' ? 'Paisaje de la región' : 'Dibujos del entorno')}
                          />
                        </div>
                        {opciones.modoColorear === 'lamina' ? (
                          <div className="fichas-grupo">
                            <span className="fichas-etiqueta">Lámina vertical</span>
                            <GrupoBotones
                              etiqueta="Elegir lámina"
                              valores={LAMINAS_COLOREAR.map((l) => l.id)}
                              valor={opciones.laminaId}
                              elegir={(v) => cambiarOpcion('laminaId', v)}
                              texto={(id) => LAMINAS_COLOREAR.find((l) => l.id === id)?.titulo ?? id}
                            />
                          </div>
                        ) : (
                          <div className="fichas-grupo">
                            <span className="fichas-etiqueta">Cantidad de dibujos</span>
                            <GrupoBotones<Dificultad>
                              etiqueta="Cantidad de dibujos"
                              valores={['basica', 'media', 'alta']}
                              valor={opciones.dificultad}
                              elegir={(v) => cambiarOpcion('dificultad', v)}
                              texto={(v) => (v === 'basica' ? '1 grande' : v === 'media' ? '2 dibujos' : '4 dibujos')}
                            />
                          </div>
                        )}
                        <CasillaFicha
                          id="opt-renglon-colorear"
                          etiqueta="Agregar renglón de reflexión al pie"
                          marcado={opciones.renglonLibre}
                          alCambiar={(v) => cambiarOpcion('renglonLibre', v)}
                        />
                      </>
                    )}
                  </Panel>

                  <Panel titulo="4. Tinta y copias">
                    <CasillaFicha
                      id="opt-tinta"
                      etiqueta="Ahorrar tinta (blanco y negro)"
                      detalle="Viene marcado para que la hoja salga nítida en cualquier impresora o fotocopia."
                      marcado={opciones.ahorrarTinta}
                      alCambiar={(v) => cambiarOpcion('ahorrarTinta', v)}
                    />
                    {tipo !== 'colorear' && (
                      <CasillaFicha
                        id="opt-respuestas"
                        etiqueta="Hoja de respuestas"
                        detalle="Muestra las soluciones para el docente en la misma ficha."
                        marcado={opciones.conRespuestas}
                        alCambiar={(v) => cambiarOpcion('conRespuestas', v)}
                      />
                    )}
                    <CasillaFicha
                      id="opt-una-por-nino"
                      etiqueta="Una por niño"
                      detalle="Saca una hoja con el apodo de cada niño de su grupo; las hojas no se guardan."
                      marcado={unaPorNino}
                      alCambiar={setUnaPorNino}
                    />
                    {unaPorNino && (
                      <div className="fichas-ninos-caja">
                        {grupos === null ? (
                          <p className="meta">Cargando sus grupos…</p>
                        ) : grupos.length === 0 ? (
                          <p className="meta">
                            Todavía no tiene grupos con niños cargados en este aparato, así que la hoja saldrá con el renglón de nombre en blanco.
                          </p>
                        ) : (
                          <>
                            <div className="armar-opciones" role="group" aria-label="Elegir grupo">
                              {grupos.map((g) => (
                                <button
                                  key={g.id}
                                  type="button"
                                  className="boton boton--secundario"
                                  aria-pressed={grupoId === g.id}
                                  onClick={() => setGrupoId(g.id)}
                                >
                                  {g.nombre}
                                </button>
                              ))}
                            </div>
                            <p className="meta">
                              {cargandoNinos
                                ? 'Leyendo los apodos del grupo…'
                                : ninos.length > 0
                                  ? `Saldrán ${ninos.length} hojas carta, una con el apodo de cada niño.`
                                  : 'Este grupo todavía no tiene niños activos.'}
                            </p>
                          </>
                        )}
                      </div>
                    )}
                  </Panel>

                  {/* Acciones rápidas también al final de opciones en celular */}
                  <div className="fichas-acciones-movil">
                    <Boton variante="primario" icono="imprimir" ancho onClick={imprimir} disabled={!ficha}>
                      Imprimir
                    </Boton>
                    <Boton variante="secundario" icono="descargar" ancho onClick={() => void bajarPdf()} disabled={!ficha || descargandoPdf}>
                      {descargandoPdf ? 'Preparando PDF…' : 'Descargar PDF'}
                    </Boton>
                    <Boton variante="secundario" icono="azar" ancho onClick={otraIgual} disabled={!ficha}>
                      {etiquetaOtraIgual}
                    </Boton>
                  </div>
                </div>

                {/* Columna de vista previa en vivo */}
                <div className={`fichas-previa${pestanaMovil === 'opciones' ? ' fichas-oculto-movil' : ''}`}>
                  <div className="fichas-barra-acciones">
                    <Boton variante="primario" icono="imprimir" onClick={imprimir} disabled={!ficha}>
                      Imprimir
                    </Boton>
                    <Boton variante="secundario" icono="descargar" onClick={() => void bajarPdf()} disabled={!ficha || descargandoPdf}>
                      {descargandoPdf ? 'Preparando PDF…' : 'Descargar PDF'}
                    </Boton>
                    <Boton variante="secundario" icono="azar" onClick={otraIgual} disabled={!ficha}>
                      {etiquetaOtraIgual}
                    </Boton>
                  </div>

                  {aviso && (
                    <p className="mensaje mensaje--ok" role="status">
                      {aviso}
                    </p>
                  )}

                  {unaPorNino && ninos.length > 1 && !opciones.conRespuestas && (
                    <div className="fichas-navegar-ninos">
                      <Boton
                        variante="texto"
                        icono="anterior"
                        disabled={indicePreviaNino <= 0}
                        onClick={() => setIndicePreviaNino((i) => Math.max(0, i - 1))}
                      >
                        Anterior
                      </Boton>
                      <span className="meta">
                        Hoja {indicePreviaNino + 1} de {ninos.length} · {apodoPrevia}
                      </span>
                      <Boton
                        variante="texto"
                        icono="siguiente"
                        disabled={indicePreviaNino >= ninos.length - 1}
                        onClick={() => setIndicePreviaNino((i) => Math.min(ninos.length - 1, i + 1))}
                      >
                        Siguiente
                      </Boton>
                    </div>
                  )}

                  {ficha ? (
                    <div className="ficha-marco">
                      <HojaFicha ficha={ficha} apodoNino={apodoPrevia} />
                    </div>
                  ) : (
                    <p className="sec">Preparando la vista previa de la hoja…</p>
                  )}
                </div>
              </div>
            );
          }}
        </Cargado>
      </div>

      {/* Área dedicada solo a impresión: una hoja carta exacta (o una por niño del grupo) */}
      {ficha && (
        <div className="ficha-impresion" aria-hidden="true">
          {apodosParaImprimir.map((apodo, idx) => (
            <div key={idx} className="ficha-impresion__pagina">
              <HojaFicha ficha={ficha} apodoNino={apodo} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
