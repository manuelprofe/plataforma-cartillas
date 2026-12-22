// Armador de fichas imprimibles (tanda 1): el docente elige materia, grado, tema del pensum,
// tipo de ficha y opciones mientras ve la hoja carta en vivo, y la imprime o la descarga en PDF.
// No guarda datos nuevos del niño ni crea migraciones: el apodo sale del grupo solo para imprimir.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Boton, claveMateria, Encabezado, Panel } from '../../adultos/base';
import { Cargado, useCarga, useTitulo } from '../../adultos/comun';
import { cargarGrupos, cargarNinos, type GrupoDoc, type Nino } from '../../adultos/docente';
import { Icono, type NombreIcono } from '../../adultos/Icono';
import { cartillaMateriales } from '../../materiales/datos';
import { elegirPensum, nombreUnidad, porPeriodo, usePensumElegido } from '../../pensum/datos';
import { ElegirPensum } from '../../pensum/ElegirPensum';
import {
  cargarEncabezadoInstitucional,
  guardarEncabezadoInstitucional,
  parsearListaNombres,
  procesarLogoArchivo,
} from './encabezado';
import { adaptarContenidoTema, type ContenidoTemaAdaptado } from './adaptadorTema';
import { cargarPaqueteFichas, resolverContextoTema, type PaqueteCartillaFichas } from './fuentes';
import { topeDelTema } from './ejercicios';
import { generarFicha, LAMINAS_COLOREAR, SILUETAS_PUNTOS, sugerirOpciones, tiposDeMateria } from './generador';
import {
  cargarOracionesLocales,
  guardarOracionesLocales,
  modosMonedasParaGrado,
  modosRectaParaGrado,
  modosRelojesParaGrado,
  ordenarOracionDisponible,
  parsearOracionesDocente,
} from './generadorP5';
import {
  esTipoPaginaCompletaGuia,
  generarGuiaTema,
  guardarEdicionLocalGuia,
  limpiarEdicionLocalGuia,
  sugerirOpcionesGuia,
  tiposCompactosDeMateria,
  tiposCompactosParaGuia,
  tiposParaGuia,
} from './guiaTema';
import { capacidadDeHoja, compatibilidadFormato, cuerpoDeCelda, dpiExportacion, geometriaHoja, nombreFormato, PAPELES } from './hoja';
import { descargarHojaCalibracion } from './calibracion';
import { descargarKitSemana, descargarPdfFicha, renderizarHojas } from './pdf';
import {
  asignarVersionesPorApodo,
  generarEvaluacion,
  sugerirOpcionesEvaluacion,
  TIPOS_ORALES_PERMITIDOS,
  TIPOS_PREGUNTA_EVAL,
  totalPaginasPdfEvaluacion,
} from './evaluacion';
import {
  descargarPdfEvaluacion,
  formatoDeEvaluacion,
  renderizarEvaluacionParaImpresion,
  type VistaEvaluacionModo,
} from './pdfEvaluacion';
import {
  descargarPdfGuia,
  formatoDeGuia,
  renderizarGuiaParaImpresion,
  totalPaginasPdfGuia,
} from './pdfGuia';
import { VistaEvaluacion, VistaGuia, VistaHoja } from './VistaHoja';
import { AvisoUtil } from '../../adultos/AvisoUtil';
import { minutosDesdeProyeccion } from '../../proyectando';
import { anotarFichaHecha, claveFicha, datosGrupoFicha, faltanDibujos, fichasRecientes } from './avisosFicha';
import { tomarTemaPendienteFichas } from './ruta';
import type {
  ContextoTema,
  Dificultad,
  EncabezadoInstitucional,
  EscalaPuntajeEval,
  EstiloPunteado,
  ExtensionEvaluacion,
  ExtensionGuia,
  FichaGenerada,
  FormatoHoja,
  FormatoOperacion,
  HojasPorPagina,
  MateriaFicha,
  ModoClave,
  ModoColorear,
  ModoGuia,
  ModoIngles,
  ModoLetras,
  ModoMonedas,
  ModoNombreNino,
  ModoRecta,
  ModoRelacionar,
  ModoRelojes,
  ModoSalidaEval,
  ModoSecuencia,
  OpcionesEvaluacion,
  OpcionesFicha,
  OpcionesGuiaTema,
  OperacionMate,
  Orientacion,
  Papel,
  SiluetaPuntosId,
  TipoFichaId,
  TipoPreguntaEval,
} from './tipos';
import '@fontsource/didact-gothic/latin-400.css';
import './fichas.css';

const VOLVER = { ruta: '/docente/planear', etiqueta: 'Planear' };

let promesaLaminasDisponibles: Promise<Set<string>> | null = null;

/** Comprueba una sola vez qué láminas de paisajes existen realmente en el paquete para no ofrecer archivos faltantes. */
function detectarLaminasDisponibles(): Promise<Set<string>> {
  if (typeof Image === 'undefined') return Promise.resolve(new Set());
  if (!promesaLaminasDisponibles) {
    const base = import.meta.env.BASE_URL;
    promesaLaminasDisponibles = Promise.all(
      LAMINAS_COLOREAR.map(
        (l) =>
          new Promise<string | null>((resolve) => {
            const img = new Image();
            img.onload = () => resolve(l.id);
            img.onerror = () => resolve(null);
            img.src = /^(?:\/|https?:|data:)/.test(l.ruta) ? l.ruta : `${base}${l.ruta}`;
          }),
      ),
    ).then((ids) => new Set(ids.filter((id): id is string => Boolean(id))));
  }
  return promesaLaminasDisponibles;
}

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

const ETIQUETA_CANTIDAD: Partial<Record<TipoFichaId, string>> = {
  'trazar-numeros': 'Números en la hoja',
  'contar-escribir': 'Recuadros para contar',
  'sumas-restas': 'Operaciones en la hoja',
  'trazar-letras': 'Letras en la hoja',
  'silaba-inicial': 'Dibujos en la hoja',
  'vocabulario-ingles': 'Palabras en la hoja',
  relacionar: 'Pares para unir',
  'completar-palabra': 'Palabras para completar',
  'secuencia-numerica': 'Secuencias en la hoja (o casillas del camino)',
  'colorear-clave': 'Casillas de ancho del mosaico',
  'sopa-letras': 'Palabras escondidas',
  'ordenar-letras': 'Palabras para ordenar',
  'comparar-numeros': 'Comparaciones',
  descomponer: 'Números para descomponer',
  incognita: 'Operaciones con incógnita',
  'doble-mitad': 'Dobles y mitades',
  'contar-silabas': 'Palabras',
  'separar-silabas': 'Palabras',
  mayusculas: 'Palabras',
  traducir: 'Palabras',
  'monedas-billetes': 'Ejercicios en la hoja',
  relojes: 'Relojes en la hoja',
  'recta-numerica': 'Rectas en la hoja',
  'ordenar-oracion': 'Oraciones en la hoja',
};

/** Cuántos ejercicios trae realmente la ficha generada (puede ser menos de lo pedido si el tema trae pocos). */
function contarEjercicios(f: FichaGenerada): number {
  switch (f.tipo) {
    case 'trazar-numeros':
    case 'trazar-letras':
      return f.filas.length;
    case 'contar-escribir':
    case 'sumas-restas':
    case 'vocabulario-ingles':
    case 'completar-palabra':
    case 'monedas-billetes':
    case 'relojes':
    case 'recta-numerica':
    case 'ordenar-oracion':
      return f.items.length;
    case 'silaba-inicial':
    case 'relacionar':
      return f.pares.length;
    case 'secuencia-numerica':
      return f.modo === 'anterior-siguiente' ? f.anteriorSiguiente.length : f.modo === 'camino' ? (f.series[0]?.casillas.length ?? 0) : f.series.length;
    case 'colorear-clave':
      return f.columnas;
    case 'sopa-letras':
      return f.palabras.length;
    case 'ordenar-letras':
      return f.items.length;
    case 'comparar-numeros':
    case 'descomponer':
    case 'incognita':
    case 'doble-mitad':
    case 'contar-silabas':
    case 'separar-silabas':
    case 'mayusculas':
    case 'traducir':
      return f.ejercicios.length;
    default:
      return 0;
  }
}

function defaultTipoParaMateria(materia: MateriaFicha): TipoFichaId {
  return tiposDeMateria(materia)[0]?.id ?? 'sumas-restas';
}

function iconoTipoFicha(id: string): NombreIcono {
  if (id.includes('colorear') || id.includes('simetria') || id.includes('mandala') || id.includes('dibuj')) return 'estrella';
  if (id.includes('sopa') || id.includes('crucigrama') || id.includes('laberinto')) return 'juegos';
  if (id.includes('trazar') || id.includes('letra') || id.includes('lectura') || id.includes('escritura') || id.includes('oracion')) return 'planear';
  if (id.includes('ingles') || id.includes('vocab')) return 'sonido';
  if (id.includes('relacionar') || id.includes('puntos') || id.includes('unir')) return 'brujula';
  if (id.includes('suma') || id.includes('resta') || id.includes('contar') || id.includes('secuencia') || id.includes('multi') || id.includes('moneda') || id.includes('reloj') || id.includes('recta')) return 'uso';
  return 'documento';
}

/** Las fichas que mejor van con este tema y grado, para armar sin recorrer todo el catálogo. */
function recomendadasPara(materia: MateriaFicha, grado: number, tema: string): TipoFichaId[] {
  const t = tema.toLowerCase();
  let r: TipoFichaId[];
  if (materia === 'Matemáticas') {
    r = /multiplic|tabla|veces|divis/.test(t) ? ['sumas-restas', 'incognita', 'doble-mitad', 'secuencia-numerica']
      : grado <= 1 ? ['contar-escribir', 'trazar-numeros', 'secuencia-numerica', 'comparar-numeros']
      : grado === 2 ? ['sumas-restas', 'descomponer', 'comparar-numeros', 'incognita']
      : ['sumas-restas', 'incognita', 'doble-mitad', 'descomponer'];
  } else if (materia === 'Español') {
    r = grado === 0 ? ['trazar-letras', 'silaba-inicial', 'completar-palabra', 'ordenar-letras']
      : grado <= 2 ? ['completar-palabra', 'contar-silabas', 'separar-silabas', 'sopa-letras']
      : ['sopa-letras', 'separar-silabas', 'relacionar', 'mayusculas'];
  } else if (materia === 'Inglés') {
    r = ['vocabulario-ingles', 'relacionar', 'traducir', 'sopa-letras', 'ordenar-letras'];
  } else {
    r = /laberinto|camino/.test(t) ? ['laberinto', 'colorear-clave', 'dibujar-guia'] : ['colorear-clave', 'dibujar-guia', 'laberinto', 'unir-puntos', 'colorear'];
  }
  return r;
}

/** Agrupa los temas con material por unidad para el selector. */
function gruposTemas(temas: { id: string; unidad?: string; nombre: string; territorio: string }[]): [string, typeof temas][] {
  const mapa = new Map<string, typeof temas>();
  for (const t of temas) {
    const num = /^u(\d+)$/i.exec(t.unidad ?? '')?.[1];
    const etiqueta = `${num ? `Unidad ${num}` : 'Temas'}${t.territorio ? ` · ${t.territorio}` : ''}`;
    mapa.set(etiqueta, [...(mapa.get(etiqueta) ?? []), t]);
  }
  return [...mapa.entries()];
}

export function ArmadorFichas() {
  useTitulo('Armar una ficha');
  const cartilla = usePensumElegido(cartillaMateriales());
  const carga = useCarga<PaqueteCartillaFichas>(() => cargarPaqueteFichas(cartilla), `fichas-paquete-${cartilla}`);

  const [familia, setFamilia] = useState<'hoja' | 'guia' | 'evaluacion'>('hoja');
  const [pestanaMovil, setPestanaMovil] = useState<'opciones' | 'previa'>('opciones');
  const [pasoActivo, setPasoActivo] = useState<1 | 2 | 3>(1);
  const [tipoEnFoco, setTipoEnFoco] = useState<TipoFichaId | null>(null);
  const [claveTema, setClaveTema] = useState<string>(() => tomarTemaPendienteFichas() ?? '');
  const [contexto, setContexto] = useState<ContextoTema | null>(null);
  const [contenidoAdaptado, setContenidoAdaptado] = useState<ContenidoTemaAdaptado | null>(null);
  const [opcionesGuia, setOpcionesGuia] = useState<OpcionesGuiaTema | null>(null);
  const [paginaGuia, setPaginaGuia] = useState(0);
  const [opcionesEval, setOpcionesEval] = useState<OpcionesEvaluacion | null>(null);
  const [vistaEval, setVistaEval] = useState<VistaEvaluacionModo>('A');
  const [paginaEval, setPaginaEval] = useState(1);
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

  // Encabezado institucional guardado solo en el navegador del docente (localStorage).
  const [encabezado, setEncabezado] = useState<EncabezadoInstitucional>(() => cargarEncabezadoInstitucional());
  const actualizarEncabezado = <K extends keyof EncabezadoInstitucional>(
    clave: K,
    valor: EncabezadoInstitucional[K],
  ) => {
    setEncabezado((prev) => {
      const siguiente = { ...prev, [clave]: valor };
      guardarEncabezadoInstitucional(siguiente);
      return siguiente;
    });
  };

  // Nombre del niño: línea en blanco, un nombre, lista pegada (solo en memoria) o grupo del docente.
  const [modoNombre, setModoNombre] = useState<ModoNombreNino>('blanco');
  const [nombreUnico, setNombreUnico] = useState('');
  const [textoListaNombres, setTextoListaNombres] = useState('');
  const [grupos, setGrupos] = useState<GrupoDoc[] | null>(null);
  const [grupoId, setGrupoId] = useState('');
  const [ninos, setNinos] = useState<Nino[]>([]);
  const [cargandoNinos, setCargandoNinos] = useState(false);
  const [indicePreviaNino, setIndicePreviaNino] = useState(0);

  const [descargandoPdf, setDescargandoPdf] = useState(false);
  const [preparandoImpresion, setPreparandoImpresion] = useState(false);
  const [aviso, setAviso] = useState('');
  const [laminasDisponibles, setLaminasDisponibles] = useState<Set<string> | null>(null);

  useEffect(() => {
    let vivo = true;
    void detectarLaminasDisponibles().then((disp) => {
      if (vivo) setLaminasDisponibles(disp);
    });
    return () => {
      vivo = false;
    };
  }, []);

  const laminasVisibles = useMemo(
    () => (laminasDisponibles ? LAMINAS_COLOREAR.filter((l) => laminasDisponibles.has(l.id)) : LAMINAS_COLOREAR),
    [laminasDisponibles],
  );

  useEffect(() => {
    if (!laminasDisponibles || laminasVisibles.length === 0) return;
    if (!laminasDisponibles.has(opciones.laminaId)) {
      setOpciones((prev) => ({ ...prev, laminaId: laminasVisibles[0].id }));
    }
  }, [laminasDisponibles, laminasVisibles, opciones.laminaId]);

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
        temasListos[0]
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

  // Resuelve las palabras, metas y textos del tema cada vez que cambia la cartilla o el tema.
  useEffect(() => {
    if (!carga.datos || !claveTema) return;
    let vivo = true;
    void adaptarContenidoTema(carga.datos, claveTema).then((adaptado) => {
      if (!vivo) return;
      const ctx = adaptado.contexto;
      setContenidoAdaptado(adaptado);
      setContexto(ctx);
      setPaginaGuia(0);
      setVistaEval('A');
      setPaginaEval(1);
      const oracGuardadas = cargarOracionesLocales(cartilla, claveTema);
      setOpciones((prev) => {
        const sug = sugerirOpciones(ctx, tipo, 1);
        return {
          ...sug,
          oracionesPropias: oracGuardadas,
          hojasPorPagina: prev.hojasPorPagina,
          papel: prev.papel,
          orientacion: prev.orientacion,
          ahorrarTinta: prev.ahorrarTinta,
          conRespuestas: prev.conRespuestas,
          conAutoevaluacion: prev.conAutoevaluacion,
        };
      });
      setOpcionesGuia((prev) => sugerirOpcionesGuia(adaptado, claveTema, prev ?? undefined));
      setOpcionesEval((prev) => sugerirOpcionesEvaluacion(adaptado, prev ?? undefined));
    });
    return () => {
      vivo = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [carga.datos, claveTema]);

  // Si «Ordena la oración» deja de estar disponible (Transición o tema sin oraciones propias), vuelve al tipo por defecto.
  useEffect(() => {
    if (!contexto) return;
    if (tipo === 'ordenar-oracion' && !ordenarOracionDisponible(contexto, opciones.oracionesPropias)) {
      setTipo(defaultTipoParaMateria(contexto.materia));
    }
  }, [contexto, tipo, opciones.oracionesPropias]);

  // Al cambiar el tipo de ficha dentro de la misma materia, ajusta las opciones sugeridas manteniendo tinta y respuestas.
  const elegirTipo = (nuevoTipo: TipoFichaId) => {
    setTipo(nuevoTipo);
    setAviso('');
    if (contexto) {
      setOpciones((prev) => {
        const sug = sugerirOpciones(contexto, nuevoTipo, 1);
        return {
          ...sug,
          oracionesPropias: prev.oracionesPropias,
          hojasPorPagina: prev.hojasPorPagina,
          papel: prev.papel,
          orientacion: prev.orientacion,
          ahorrarTinta: prev.ahorrarTinta,
          conRespuestas: prev.conRespuestas,
          conAutoevaluacion: prev.conAutoevaluacion,
        };
      });
    }
  };

  // Carga los grupos del docente solo si elige nombres "De mi grupo".
  useEffect(() => {
    if (modoNombre !== 'grupo' || grupos !== null) return;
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
  }, [modoNombre, grupos]);

  // Carga los apodos activos del grupo elegido.
  useEffect(() => {
    if (modoNombre !== 'grupo' || !grupoId) {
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
  }, [modoNombre, grupoId]);

  const formato = useMemo<FormatoHoja>(
    () => ({ papel: opciones.papel, orientacion: opciones.orientacion, hojasPorPagina: opciones.hojasPorPagina }),
    [opciones.papel, opciones.orientacion, opciones.hojasPorPagina],
  );
  const compatFormato = useMemo(() => compatibilidadFormato(tipo, formato), [tipo, formato]);
  const celdaHoja = useMemo(() => geometriaHoja(formato).celdas[0], [formato]);
  const capacidad = useMemo(
    () =>
      capacidadDeHoja(tipo, celdaHoja, {
        // Igual que el generador: los dibujos solo se usan hasta el 10 y con operaciones en horizontal.
        conDibujos: opciones.conDibujos && opciones.rangoMax <= 10 && opciones.formatoOperacion === 'horizontal',
        formatoOperacion: opciones.formatoOperacion,
        modoSecuencia: opciones.modoSecuencia,
        modoRelojes: opciones.modoRelojes,
        grado: contexto?.grado,
        rangoMin: opciones.rangoMin,
        rangoMax: opciones.rangoMax,
        modoRelacionar: opciones.modoRelacionar,
      }),
    [tipo, celdaHoja, opciones.conDibujos, opciones.rangoMin, opciones.rangoMax, opciones.formatoOperacion, opciones.modoSecuencia, opciones.modoRelojes, opciones.modoRelacionar, contexto?.grado],
  );
  const aspectoHoja = useMemo(() => {
    const c = cuerpoDeCelda(celdaHoja);
    return Math.round((c.alto / c.ancho) * 100) / 100;
  }, [celdaHoja]);

  // Mientras el docente no fije la cantidad, se ajusta sola para llenar la hoja elegida.
  useEffect(() => {
    setOpciones((prev) => {
      const llena = capacidad?.llena;
      const nuevaCantidad = !prev.cantidadManual && llena ? llena : prev.cantidad;
      if (prev.aspectoCuerpo === aspectoHoja && prev.cantidad === nuevaCantidad) return prev;
      return { ...prev, aspectoCuerpo: aspectoHoja, cantidad: nuevaCantidad };
    });
  }, [capacidad, aspectoHoja, tipo, claveTema]);

  const ficha = useMemo(() => {
    if (!contexto) return null;
    return generarFicha(contexto, tipo, opciones);
  }, [contexto, tipo, opciones]);

  const guia = useMemo(() => {
    if (!contenidoAdaptado || !opcionesGuia) return null;
    return generarGuiaTema(contenidoAdaptado, opcionesGuia);
  }, [contenidoAdaptado, opcionesGuia]);

  const evaluacion = useMemo(() => {
    if (!contenidoAdaptado || !opcionesEval) return null;
    return generarEvaluacion(contenidoAdaptado, opcionesEval);
  }, [contenidoAdaptado, opcionesEval]);

  const listaNombresPegada = useMemo(() => parsearListaNombres(textoListaNombres), [textoListaNombres]);

  const apodosParaImprimir = useMemo<(string | undefined)[]>(() => {
    if (opciones.conRespuestas) return [undefined];
    if (modoNombre === 'unico') {
      const n = nombreUnico.trim();
      return [n || undefined];
    }
    if (modoNombre === 'lista') {
      return listaNombresPegada.length > 0 ? listaNombresPegada : [undefined];
    }
    if (modoNombre === 'grupo' && ninos.length > 0) {
      return ninos.map((n) => n.apodo);
    }
    return [undefined];
  }, [modoNombre, nombreUnico, listaNombresPegada, ninos, opciones.conRespuestas]);

  // En guía y evaluación, la hoja del docente sale una sola vez al final (R4), nunca suprime los nombres de los niños.
  const apodosGuia = useMemo<(string | undefined)[]>(() => {
    if (modoNombre === 'unico') {
      const n = nombreUnico.trim();
      return [n || undefined];
    }
    if (modoNombre === 'lista') {
      return listaNombresPegada.length > 0 ? listaNombresPegada : [undefined];
    }
    if (modoNombre === 'grupo' && ninos.length > 0) {
      return ninos.map((n) => n.apodo);
    }
    return [undefined];
  }, [modoNombre, nombreUnico, listaNombresPegada, ninos]);

  const totalPaginasGuia = useMemo(
    () => (guia ? totalPaginasPdfGuia(guia, apodosGuia.length) : 0),
    [guia, apodosGuia.length],
  );

  const copiasEvalAsignadas = useMemo(
    () => (evaluacion && opcionesEval ? asignarVersionesPorApodo(apodosGuia, evaluacion, opcionesEval.modoSalida) : []),
    [evaluacion, opcionesEval, apodosGuia],
  );

  const totalPaginasEval = useMemo(
    () => (evaluacion && opcionesEval ? totalPaginasPdfEvaluacion(evaluacion, apodosGuia, opcionesEval.modoSalida) : 0),
    [evaluacion, opcionesEval, apodosGuia],
  );

  const paginasImpresion = useMemo<{ izq?: string; der?: string }[]>(() => {
    if (opciones.hojasPorPagina === 2) {
      if (apodosParaImprimir.length === 1) {
        return [{ izq: apodosParaImprimir[0], der: apodosParaImprimir[0] }];
      }
      const pares: { izq?: string; der?: string }[] = [];
      for (let i = 0; i < apodosParaImprimir.length; i += 2) {
        pares.push({
          izq: apodosParaImprimir[i],
          der: i + 1 < apodosParaImprimir.length ? apodosParaImprimir[i + 1] : apodosParaImprimir[i],
        });
      }
      return pares;
    }
    return apodosParaImprimir.map((a) => ({ izq: a }));
  }, [apodosParaImprimir, opciones.hojasPorPagina]);

  const subirLogo = async (archivo: File | undefined) => {
    if (!archivo) return;
    try {
      const dataUrl = await procesarLogoArchivo(archivo);
      actualizarEncabezado('logoDataUrl', dataUrl);
      setAviso('Logo institucional cargado solo en este navegador.');
    } catch {
      setAviso('No pudimos leer esa imagen; intente con un archivo PNG o JPG.');
    }
  };

  const cambiarOpcion = <K extends keyof OpcionesFicha>(clave: K, valor: OpcionesFicha[K]) => {
    setOpciones((prev) => ({ ...prev, [clave]: valor }));
    setAviso('');
  };

  const actualizarOracionesPropias = (texto: string) => {
    setOpciones((prev) => ({ ...prev, oracionesPropias: texto }));
    if (claveTema) {
      guardarOracionesLocales(cartilla, claveTema, texto);
    }
    setAviso('');
  };

  const cambiarOpcionGuia = <K extends keyof OpcionesGuiaTema>(clave: K, valor: OpcionesGuiaTema[K]) => {
    setOpcionesGuia((prev) => (prev ? { ...prev, [clave]: valor } : prev));
    if (clave === 'extension') setPaginaGuia(0);
    setAviso('');
  };

  const actualizarMetasGuia = (texto: string) => {
    const lineas = texto.split(/\r?\n/).slice(0, 6);
    setOpcionesGuia((prev) => (prev ? { ...prev, metasEditables: lineas } : prev));
    if (claveTema) {
      const limpias = lineas.map((l) => l.trim()).filter(Boolean);
      guardarEdicionLocalGuia(cartilla, claveTema, { metasEditables: limpias.length > 0 ? limpias : undefined });
    }
    setAviso('');
  };

  const actualizarRetoGuia = (texto: string) => {
    setOpcionesGuia((prev) => (prev ? { ...prev, retoEditable: texto } : prev));
    if (claveTema) {
      guardarEdicionLocalGuia(cartilla, claveTema, { retoEditable: texto.trim() ? texto : undefined });
    }
    setAviso('');
  };

  const actualizarNotaCasaGuia = (texto: string) => {
    setOpcionesGuia((prev) => (prev ? { ...prev, notaCasaEditable: texto } : prev));
    if (claveTema) {
      guardarEdicionLocalGuia(cartilla, claveTema, { notaCasaEditable: texto.trim() ? texto : undefined });
    }
    setAviso('');
  };

  const restaurarMetasGuia = () => {
    if (!contenidoAdaptado) return;
    setOpcionesGuia((prev) => (prev ? { ...prev, metasEditables: [...contenidoAdaptado.metasNino] } : prev));
    if (claveTema) {
      guardarEdicionLocalGuia(cartilla, claveTema, { metasEditables: undefined });
    }
    setAviso('Se restauraron las metas originales del tema.');
  };

  const restaurarTextosGuia = () => {
    if (!contenidoAdaptado) return;
    if (claveTema) limpiarEdicionLocalGuia(cartilla, claveTema);
    setOpcionesGuia((prev) =>
      prev
        ? {
            ...prev,
            metasEditables: [...contenidoAdaptado.metasNino],
            retoEditable: '',
            notaCasaEditable: '',
          }
        : prev,
    );
    setAviso('Se restauraron las metas, el reto final y la nota para la casa del tema.');
  };

  const cambiarBloqueGuia = (indice: number, nuevoTipo: TipoFichaId) => {
    setOpcionesGuia((prev) => {
      if (!prev) return prev;
      const siguientes = [...prev.tiposBloques];
      siguientes[indice] = nuevoTipo;
      return { ...prev, tiposBloques: siguientes };
    });
    setAviso('');
  };

  const cambiarOpcionEval = <K extends keyof OpcionesEvaluacion>(clave: K, valor: OpcionesEvaluacion[K]) => {
    setOpcionesEval((prev) => (prev ? { ...prev, [clave]: valor } : prev));
    if (clave === 'extension') setPaginaEval(1);
    setAviso('');
  };

  const alternarTipoPreguntaEval = (idTipo: TipoPreguntaEval, activo: boolean) => {
    setOpcionesEval((prev) => {
      if (!prev) return prev;
      const actuales = prev.tiposActivos;
      if (activo) {
        return actuales.includes(idTipo) ? prev : { ...prev, tiposActivos: [...actuales, idTipo] };
      }
      if (actuales.length <= 1) return prev;
      return { ...prev, tiposActivos: actuales.filter((t) => t !== idTipo) };
    });
    setAviso('');
  };

  const otraIgual = () => {
    if (familia === 'guia') {
      setOpcionesGuia((prev) => (prev ? { ...prev, semilla: prev.semilla + 1 } : prev));
      setAviso('Listo: se generaron ejercicios nuevos en toda la guía.');
      return;
    }
    if (familia === 'evaluacion') {
      setOpcionesEval((prev) => (prev ? { ...prev, semilla: prev.semilla + 1 } : prev));
      setAviso('Listo: se generaron preguntas nuevas en la evaluación.');
      return;
    }
    setOpciones((prev) => ({ ...prev, semilla: prev.semilla + 1 }));
    setAviso('Listo: se generaron ejercicios nuevos manteniendo sus opciones.');
  };

  const [hojasImpresion, setHojasImpresion] = useState<string[] | null>(null);
  const [formatoImpresion, setFormatoImpresion] = useState<FormatoHoja | null>(null);

  useEffect(() => {
    const limpiar = () => {
      setHojasImpresion(null);
      setFormatoImpresion(null);
    };
    window.addEventListener('afterprint', limpiar);
    return () => window.removeEventListener('afterprint', limpiar);
  }, []);

  // Imprime exactamente lo que se ve en la vista previa: cada hoja se dibuja con DPI adaptativo y va como imagen a su papel.
  const imprimir = async () => {
    if (familia === 'evaluacion') {
      if (!evaluacion || !opcionesEval) return;
      setAviso('');
      setPreparandoImpresion(true);
      try {
        const { paginas } = await renderizarEvaluacionParaImpresion(
          evaluacion,
          opcionesEval.papel,
          apodosGuia,
          opcionesEval.modoSalida,
          encabezado,
        );
        setFormatoImpresion(formatoDeEvaluacion(opcionesEval.papel));
        setHojasImpresion(paginas);
        await new Promise<void>((ok) => window.requestAnimationFrame(() => window.requestAnimationFrame(() => ok())));
        await Promise.all(
          [...document.querySelectorAll<HTMLImageElement>('.ficha-impresion__hoja')].map((i) => i.decode().catch(() => undefined)),
        );
        window.print();
      } catch {
        setAviso('No se pudo preparar la impresión de la evaluación. Pruebe con Descargar PDF.');
      } finally {
        setPreparandoImpresion(false);
      }
      return;
    }
    if (familia === 'guia') {
      if (!guia || !opcionesGuia) return;
      setAviso('');
      setPreparandoImpresion(true);
      try {
        const urls = await renderizarGuiaParaImpresion(guia, apodosGuia, encabezado, opcionesGuia.papel);
        setFormatoImpresion(formatoDeGuia(opcionesGuia.papel));
        setHojasImpresion(urls);
        await new Promise<void>((ok) => window.requestAnimationFrame(() => window.requestAnimationFrame(() => ok())));
        await Promise.all(
          [...document.querySelectorAll<HTMLImageElement>('.ficha-impresion__hoja')].map((i) => i.decode().catch(() => undefined)),
        );
        window.print();
      } catch {
        setAviso('No se pudo preparar la impresión de la guía. Pruebe con Descargar PDF.');
      } finally {
        setPreparandoImpresion(false);
      }
      return;
    }
    if (!ficha) return;
    setAviso('');
    setPreparandoImpresion(true);
    try {
      const dpi = dpiExportacion();
      const hojas = await renderizarHojas(ficha, apodosParaImprimir, formato, encabezado, false, dpi);
      if (fichaApoyo) hojas.push(...(await renderizarHojas(fichaApoyo, [undefined], formato, encabezado, false, dpi)));
      const urls = hojas.map((h) => {
        const u = h.toDataURL('image/jpeg', 0.92);
        h.width = 0;
        h.height = 0;
        return u;
      });
      setFormatoImpresion(formato);
      setHojasImpresion(urls);
      await new Promise<void>((ok) => window.requestAnimationFrame(() => window.requestAnimationFrame(() => ok())));
      await Promise.all(
        [...document.querySelectorAll<HTMLImageElement>('.ficha-impresion__hoja')].map((i) => i.decode().catch(() => undefined)),
      );
      window.print();
      anotarFichaHecha(claveActual);
    } catch {
      setAviso('No se pudo preparar la impresión. Pruebe con Descargar PDF.');
    } finally {
      setPreparandoImpresion(false);
    }
  };

  const bajarPdf = async () => {
    if (familia === 'evaluacion') {
      if (!evaluacion || !opcionesEval) return;
      setDescargandoPdf(true);
      setAviso('');
      try {
        const nombreSlug = evaluacion.tituloTema
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || 'tema';
        await descargarPdfEvaluacion(
          evaluacion,
          opcionesEval.papel,
          apodosGuia,
          opcionesEval.modoSalida,
          `evaluacion-${nombreSlug}.pdf`,
          encabezado,
        );
        setAviso(
          `Evaluación descargada: ${nombreFormato(formatoDeEvaluacion(opcionesEval.papel))}, ${totalPaginasEval} ${totalPaginasEval === 1 ? 'página' : 'páginas'}.`,
        );
      } catch {
        setAviso('No pudimos armar el PDF de la evaluación en este navegador; puede usar Imprimir y elegir Guardar como PDF.');
      } finally {
        setDescargandoPdf(false);
      }
      return;
    }
    if (familia === 'guia') {
      if (!guia || !opcionesGuia) return;
      setDescargandoPdf(true);
      setAviso('');
      try {
        const { totalPaginas } = await descargarPdfGuia(guia, apodosGuia, encabezado, opcionesGuia.papel);
        setAviso(
          `Guía descargada: ${nombreFormato(formatoDeGuia(opcionesGuia.papel))}, ${totalPaginas} ${totalPaginas === 1 ? 'página' : 'páginas'}.`,
        );
      } catch {
        setAviso('No pudimos armar el PDF de la guía en este navegador; puede usar Imprimir y elegir Guardar como PDF.');
      } finally {
        setDescargandoPdf(false);
      }
      return;
    }
    if (!ficha) return;
    setDescargandoPdf(true);
    setAviso('');
    try {
      await descargarPdfFicha(ficha, apodosParaImprimir, formato, encabezado, fichaApoyo);
      anotarFichaHecha(claveActual);
      const total = paginasImpresion.length + (fichaApoyo ? 1 : 0);
      setAviso(`PDF descargado: ${nombreFormato(formato)}, ${total} ${total === 1 ? 'hoja' : 'hojas'}.`);
    } catch {
      setAviso('No pudimos armar el PDF directo en este navegador, así que puede usar el botón Imprimir y elegir Guardar como PDF.');
    } finally {
      setDescargandoPdf(false);
    }
  };

  const [descargandoCalibracion, setDescargandoCalibracion] = useState(false);
  const bajarCalibracion = async () => {
    setDescargandoCalibracion(true);
    setAviso('');
    try {
      const { dpi } = await descargarHojaCalibracion(encabezado);
      setAviso(`Hoja de calibración descargada (${dpi} DPI): Carta 1 por hoja y Media carta 2 por hoja.`);
    } catch {
      setAviso('No pudimos armar la hoja de calibración en este navegador.');
    } finally {
      setDescargandoCalibracion(false);
    }
  };

  const [armandoKit, setArmandoKit] = useState(false);
  const bajarKit = async () => {
    if (!ficha || !contexto) return;
    setArmandoKit(true);
    setAviso('');
    try {
      // La ficha de la casa es otra tanda del mismo tipo: si sale igual a la de clase, se prueban otras semillas para
      // que no se repita la misma hoja.
      const huella = (f: FichaGenerada) => JSON.stringify({ ...f, conRespuestas: false });
      let casa = generarFicha(contexto, tipo, { ...opciones, conRespuestas: false, semilla: opciones.semilla + 7 });
      for (let k = 1; k <= 6 && huella(casa) === huella(ficha); k++) {
        casa = generarFicha(contexto, tipo, { ...opciones, conRespuestas: false, semilla: opciones.semilla + 7 + k * 13 });
      }
      // El video del tema sale de public/biblioteca/videos.json (la misma fuente de la Biblioteca), con clave
      // «cartilla/tema». Si el tema no trae video, se busca el de otro tema de la misma unidad; sin ninguno, la guía
      // se arma completa sin esa tarjeta.
      let video: { titulo: string; url: string; guia?: string } | null = null;
      try {
        const r = await fetch(`${import.meta.env.BASE_URL}biblioteca/videos.json`);
        const j = (r.ok ? await r.json() : {}) as Record<string, Array<string | { url: string; titulo?: string; guia?: string }>>;
        for (const id of contexto.idsTema ?? []) {
          const v0 = j[`${contexto.cartillaId}/${id}`]?.[0];
          if (!v0) continue;
          const url = typeof v0 === 'string' ? v0 : v0.url;
          if (!url) continue;
          video = { titulo: (typeof v0 === 'object' && v0.titulo) || 'Video del tema', url, guia: typeof v0 === 'object' ? v0.guia : undefined };
          break;
        }
      } catch { /* sin video, el kit sale igual */ }
      let fichaRepaso: FichaGenerada | null = null;
      if (repaso && carga.datos) {
        const ctx = await resolverContextoTema(carga.datos, repaso.clave);
        const t = recomendadasPara(ctx.materia, ctx.grado, ctx.tituloTema).find((x) => tiposDeMateria(ctx.materia).some((y) => y.id === x) && !faltanDibujos(ctx, x)) ?? tipo;
        fichaRepaso = generarFicha(ctx, t, { ...sugerirOpciones(ctx, t, 1), papel: opciones.papel, orientacion: opciones.orientacion, ahorrarTinta: opciones.ahorrarTinta });
      }
      await descargarKitSemana(
        { ...ficha, conRespuestas: false },
        casa,
        { materia: contexto.materia, gradoNombre: contexto.gradoNombre, tituloTema: contexto.tituloTema, temasPensum: contexto.temasPensum, palabras: contexto.materia === 'Inglés' ? contexto.palabras.map((w) => w.en) : undefined, video },
        formato,
        encabezado,
        fichaRepaso,
      );
      setAviso(`Kit descargado: guía del docente, ${fichaRepaso ? 'repaso, ' : ''}ficha de clase y ficha de la casa en un solo PDF.`);
    } catch {
      setAviso('No pudimos armar el kit en este navegador. Descargue la ficha por separado.');
    } finally {
      setArmandoKit(false);
    }
  };

  // ---- Avisos que solo salen si hacen falta (máximo uno)
  const [hechasAntes] = useState(fichasRecientes);
  const grupoFicha = useCarga(() => datosGrupoFicha(cartilla), `fichas-grupo-${cartilla}`);
  const [conApoyo, setConApoyo] = useState(false);
  const [repaso, setRepaso] = useState<{ clave: string; nombre: string } | null>(null);
  const claveActual = claveFicha(cartilla, claveTema, tipo, opciones.semilla);
  const fichaApoyo = useMemo(
    () =>
      conApoyo && contexto && capacidad && !opciones.conRespuestas
        ? generarFicha(contexto, tipo, { ...opciones, cantidadManual: true, cantidad: capacidad.min })
        : null,
    [conApoyo, contexto, tipo, opciones, capacidad],
  );
  // El repaso es de la cartilla en que se pidió.
  useEffect(() => {
    setRepaso(null);
    setConApoyo(false);
  }, [cartilla]);

  /** El tema que quedó a medias, como clave del selector ("m:colores" o "p:u3"). */
  const temaRepaso = useMemo(() => {
    const id = grupoFicha.datos?.aMedias;
    if (!id || !carga.datos) return null;
    const listo = carga.datos.temasListos.find((t) => t.id === id);
    if (listo) return { clave: `m:${id}`, nombre: listo.nombre };
    const unidad = carga.datos.pensum.unidades.find((u) => u.id === id || id.startsWith(`${u.id}-`));
    return unidad ? { clave: `p:${unidad.id}`, nombre: unidad.titulo } : null;
  }, [grupoFicha.datos, carga.datos]);

  const tipoSinDibujos =
    contexto && faltanDibujos(contexto, tipo)
      ? recomendadasPara(contexto.materia, contexto.grado, contexto.tituloTema).find((t) => !faltanDibujos(contexto, t) && tiposDeMateria(contexto.materia).some((x) => x.id === t))
      : undefined;

  const avisoFicha = ficha && contexto && (
    <AvisoUtil
      key={cartilla}
      avisos={[
        Boolean(hechasAntes[claveActual]) && { regla: 'ficha-repetida', texto: 'Ya la imprimió esta semana. ¿Ejercicios nuevos?', boton: 'Cambiar', aplicar: otraIgual },
        tipoSinDibujos && { regla: 'pocos-dibujos', texto: 'Este tema trae pocos dibujos. ¿Probamos otra ficha?', boton: 'Cambiar', aplicar: () => elegirTipo(tipoSinDibujos) },
        // Mientras se proyecta no sale nada que hable del grupo, aunque no nombre a nadie.
        Boolean(grupoFicha.datos?.conApoyos) && capacidad !== null && capacidad.min < contarEjercicios(ficha) && minutosDesdeProyeccion() === null && {
          regla: 'copia-apoyo',
          texto: '¿Sumamos una copia con ejercicios más grandes?',
          boton: 'Sumar',
          aplicar: () => {
            setConApoyo(true);
            setAviso('La copia con ejercicios más grandes sale al final.');
          },
        },
        temaRepaso !== null && temaRepaso.clave !== claveTema && {
          regla: 'kit-repaso',
          texto: `¿Sumamos al kit un repaso de «${temaRepaso.nombre}»?`,
          boton: 'Sumar',
          aplicar: () => {
            setRepaso(temaRepaso);
            setAviso('El kit de la semana lleva el repaso.');
          },
        },
      ]}
    />
  );

  const etiquetaOtraIgual =
    familia === 'guia'
      ? 'Ejercicios nuevos en la guía'
      : familia === 'evaluacion'
        ? 'Preguntas nuevas'
        : contexto?.materia === 'Matemáticas'
          ? 'Otra igual con números nuevos'
          : 'Otra igual con ejercicios nuevos';

  const apodosActivos = familia === 'hoja' ? apodosParaImprimir : apodosGuia;
  const nombresMultiples = (familia !== 'hoja' || !opciones.conRespuestas) && apodosActivos.length > 1;
  const apodoPrevia = nombresMultiples
    ? apodosActivos[Math.min(indicePreviaNino, apodosActivos.length - 1)]
    : apodosActivos[0];
  const copiaEvalPrevia =
    familia === 'evaluacion' && copiasEvalAsignadas.length > 0
      ? copiasEvalAsignadas[Math.min(indicePreviaNino, copiasEvalAsignadas.length - 1)]
      : undefined;
  const listoParaExportar =
    familia === 'guia' ? Boolean(guia) : familia === 'evaluacion' ? Boolean(evaluacion) : Boolean(ficha);

  return (
    <div className="fichas-pantalla">
      <div className="no-imprimir">
        <Encabezado
          titulo="Armar ficha"
          volver={VOLVER}
          ilustracion="planear"
        />

        <div className="fichas-familias" role="tablist" aria-label="Tipo de material imprimible">
          <button
            type="button"
            role="tab"
            aria-selected={familia === 'hoja'}
            className={`fichas-familia-tab${familia === 'hoja' ? ' fichas-familia-tab--activa' : ''}`}
            onClick={() => {
              setFamilia('hoja');
              setAviso('');
            }}
          >
            <strong>Hoja suelta</strong>
            <span>1 página · práctica rápida</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={familia === 'guia'}
            className={`fichas-familia-tab${familia === 'guia' ? ' fichas-familia-tab--activa' : ''}`}
            onClick={() => {
              setFamilia('guia');
              setPaginaGuia(0);
              setAviso('');
            }}
          >
            <strong>Guía del tema</strong>
            <span>2 o 4 páginas · cuadernillo completo</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={familia === 'evaluacion'}
            className={`fichas-familia-tab${familia === 'evaluacion' ? ' fichas-familia-tab--activa' : ''}`}
            onClick={() => {
              setFamilia('evaluacion');
              setVistaEval('A');
              setPaginaEval(1);
              setAviso('');
            }}
          >
            <strong>Evaluación</strong>
            <span>1 o 2 páginas · versiones A y B</span>
          </button>
        </div>

        <nav className="fichas-pasos" aria-label="Pasos para armar el material">
          {(
            [
              { n: 1, label: 'Tema', id: 'ficha-paso-1' },
              { n: 2, label: familia === 'guia' ? 'Guía' : familia === 'evaluacion' ? 'Evaluación' : 'Tipo', id: 'ficha-paso-2' },
              { n: 3, label: 'Opciones', id: 'ficha-paso-3' },
            ] as const
          ).map((p) => (
            <button
              key={p.n}
              type="button"
              className={`fichas-paso${pasoActivo === p.n ? ' fichas-paso--activo' : ''}`}
              aria-current={pasoActivo === p.n ? 'step' : undefined}
              onClick={() => {
                setPasoActivo(p.n);
                setPestanaMovil('opciones');
                document.getElementById(p.id)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
              }}
            >
              <span className="fichas-paso__num">{p.n}</span>
              <span>{p.label}</span>
            </button>
          ))}
        </nav>

        {/* En celular (< 1024 px): pestañas táctiles entre Opciones y Vista previa para evitar desbordes */}
        <div className="fichas-tabs-movil" role="tablist" aria-label="Vista del armador de fichas">
          <button
            type="button"
            role="tab"
            aria-selected={pestanaMovil === 'opciones'}
            className={`fichas-tab${pestanaMovil === 'opciones' ? ' fichas-tab--activa' : ''}`}
            onClick={() => setPestanaMovil('opciones')}
          >
            Opciones
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={pestanaMovil === 'previa'}
            className={`fichas-tab${pestanaMovil === 'previa' ? ' fichas-tab--activa' : ''}`}
            onClick={() => setPestanaMovil('previa')}
          >
            Vista previa
          </button>
        </div>

        <Cargado carga={carga}>
          {({ catalogo, pensum, temasListos }) => {
            const materiaActual = (['Matemáticas', 'Español', 'Inglés', 'Artística'].includes(pensum.materia)
              ? pensum.materia
              : 'Matemáticas') as MateriaFicha;
            const matClave = claveMateria(materiaActual);
            const tiposDisponibles = tiposDeMateria(materiaActual).filter(
              (t) => t.id !== 'ordenar-oracion' || ordenarOracionDisponible(contexto, opciones.oracionesPropias),
            );
            const puedeActivarOrdenarConPropias =
              Boolean(contexto) &&
              (contexto?.grado ?? 0) >= 1 &&
              (materiaActual === 'Español' || materiaActual === 'Inglés') &&
              !ordenarOracionDisponible(contexto, opciones.oracionesPropias);
            const tiposGuia = contexto ? tiposParaGuia(contexto) : tiposDisponibles;
            const tiposCompactosGuia = contexto
              ? tiposCompactosParaGuia(contexto)
              : tiposDisponibles.filter((t) => new Set(tiposCompactosDeMateria(materiaActual)).has(t.id));
            const idsCompactosGuia = new Set(tiposCompactosGuia.map((t) => t.id));
            const periodos = porPeriodo(pensum);
            const tipoMostrado = tiposDisponibles.find((t) => t.id === (tipoEnFoco ?? tipo)) ?? tiposDisponibles[0];
            const nombreTipo = (id: TipoFichaId) => tiposGuia.find((t) => t.id === id)?.nombre ?? id;

            return (
              <>
              {familia === 'hoja' && avisoFicha}
              <div className="fichas-rejilla">
                {/* Columna de controles */}
                <div className={`fichas-controles${pestanaMovil === 'previa' ? ' fichas-oculto-movil' : ''}`}>
                  <div id="ficha-paso-1" onFocus={() => setPasoActivo(1)} onClick={() => setPasoActivo(1)}>
                  <Panel titulo="1 · Tema">
                    <ElegirPensum compacto catalogo={catalogo} valor={cartilla} elegir={elegirPensum} />
                    <div className="campo">
                      <label htmlFor="ficha-tema">Tema</label>
                      <select
                        id="ficha-tema"
                        className="fichas-select"
                        value={claveTema}
                        onChange={(e) => setClaveTema(e.target.value)}
                      >
                        {gruposTemas(temasListos).map(([unidad, lista]) => (
                          <optgroup key={`m-${unidad}`} label={unidad}>
                            {lista.map((t) => (
                              <option key={`m:${t.id}`} value={`m:${t.id}`}>
                                {t.nombre}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                        {periodos.map((per) => (
                          <optgroup
                            key={per.numero}
                            label={`Contenido del pensum · Periodo ${per.numero}${per.titulo ? ` · ${per.titulo}` : ''}`}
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
                  </div>

                  <div id="ficha-paso-2" onFocus={() => setPasoActivo(2)} onClick={() => setPasoActivo(2)}>
                  {familia === 'evaluacion' ? (
                    <Panel titulo="2 · Contenido de la evaluación">
                      {opcionesEval && evaluacion ? (
                        <>
                          <p className="fichas-aviso-papel">
                            Evaluación solo para imprimir y calificar en papel; no guarda ni publica notas en la plataforma.
                          </p>

                          <div className="fichas-grupo">
                            <span className="fichas-etiqueta">Extensión</span>
                            <GrupoBotones<ExtensionEvaluacion>
                              etiqueta="Extensión de la evaluación"
                              valores={['quiz', 'completa']}
                              valor={opcionesEval.extension}
                              elegir={(v) => cambiarOpcionEval('extension', v)}
                              texto={(v) => (v === 'quiz' ? 'Quiz corto (1 pág.)' : 'Completa (2 págs.)')}
                            />
                          </div>

                          <div className="fichas-grupo">
                            <span className="fichas-etiqueta">Tipos de pregunta</span>
                            {(evaluacion.esOralInicial
                              ? TIPOS_PREGUNTA_EVAL.filter((tp) => TIPOS_ORALES_PERMITIDOS.includes(tp.id))
                              : TIPOS_PREGUNTA_EVAL
                            ).map((tp) => (
                              <CasillaFicha
                                key={tp.id}
                                id={`eval-tipo-${tp.id}`}
                                etiqueta={
                                  evaluacion.esOralInicial && tp.id === 'opcion-multiple'
                                    ? 'Encerrar el dibujo (dictado oral)'
                                    : evaluacion.esOralInicial && tp.id === 'respuesta-corta'
                                      ? 'Dibujo guiado'
                                      : tp.nombre
                                }
                                detalle={
                                  evaluacion.esOralInicial && tp.id === 'opcion-multiple'
                                    ? 'El niño escucha la consigna y encierra el dibujo correcto.'
                                    : evaluacion.esOralInicial && tp.id === 'respuesta-corta'
                                      ? 'El niño dibuja lo que indica el docente en un recuadro amplio.'
                                      : tp.descripcion
                                }
                                marcado={opcionesEval.tiposActivos.includes(tp.id)}
                                alCambiar={(v) => alternarTipoPreguntaEval(tp.id, v)}
                              />
                            ))}
                            {evaluacion.esOralInicial && (
                              <p className="meta">
                                En Transición y 1.° las preguntas se responden escuchando y mirando dibujos, sin exigir lectura ni escritura.
                              </p>
                            )}
                          </div>

                          <div className="fichas-grupo">
                            <CasillaFicha
                              id="eval-opt-ab"
                              etiqueta="Generar versiones A y B"
                              detalle={
                                evaluacion.esOralInicial
                                  ? 'Mantiene el mismo orden de filas para dictar una sola vez y cambia el orden de los dibujos dentro de cada fila.'
                                  : 'Mismas preguntas y mismo total en distinto orden para evitar copia.'
                              }
                              marcado={opcionesEval.versionesAB}
                              alCambiar={(v) => {
                                cambiarOpcionEval('versionesAB', v);
                                if (!v && vistaEval === 'B') setVistaEval('A');
                              }}
                            />
                            {opcionesEval.versionesAB && (
                              <div className="fichas-ninos-caja">
                                <span className="fichas-etiqueta">Qué versiones incluir al imprimir</span>
                                <GrupoBotones<ModoSalidaEval>
                                  etiqueta="Versiones para imprimir"
                                  valores={['ambas', 'solo-a', 'solo-b']}
                                  valor={opcionesEval.modoSalida}
                                  elegir={(v) => cambiarOpcionEval('modoSalida', v)}
                                  texto={(v) => (v === 'ambas' ? 'Ambas (A + B)' : v === 'solo-a' ? 'Solo A' : 'Solo B')}
                                />
                                <p className="meta">
                                  Al imprimir con lista o grupo de niños en «Ambas», se alternan automáticamente A, B, A, B…
                                </p>
                              </div>
                            )}
                          </div>

                          <div className="fichas-grupo">
                            {evaluacion.esTransicion ? (
                              <>
                                <CasillaFicha
                                  id="eval-opt-caritas"
                                  etiqueta="Valoración con caritas"
                                  detalle="Apagada de entrada. Al activarla, aparece arriba una casilla con 3 caritas para que usted encierre el logro, sin números."
                                  marcado={Boolean(opcionesEval.mostrarValoracionCaritas)}
                                  alCambiar={(v) => cambiarOpcionEval('mostrarValoracionCaritas', v)}
                                />
                                <p className="fichas-tipo-nota">
                                  En Transición el docente dicta cada fila con el guion de la hoja final.
                                </p>
                              </>
                            ) : (
                              <>
                                <CasillaFicha
                                  id="eval-opt-puntaje"
                                  etiqueta="Mostrar puntaje en la hoja"
                                  detalle="Apagada de entrada para que usted decida si desea calificar con números."
                                  marcado={opcionesEval.mostrarPuntaje}
                                  alCambiar={(v) => cambiarOpcionEval('mostrarPuntaje', v)}
                                />
                                {opcionesEval.mostrarPuntaje && (
                                  <div className="fichas-ninos-caja">
                                    <span className="fichas-etiqueta">Escala de puntaje</span>
                                    <GrupoBotones<EscalaPuntajeEval>
                                      etiqueta="Escala de puntaje"
                                      valores={['5', '10', '100', 'libre']}
                                      valor={opcionesEval.escalaPuntaje}
                                      elegir={(v) => cambiarOpcionEval('escalaPuntaje', v)}
                                      texto={(v) =>
                                        v === '5'
                                          ? 'Sobre 5,0'
                                          : v === '10'
                                            ? 'Sobre 10'
                                            : v === '100'
                                              ? 'Sobre 100'
                                              : 'Total libre'
                                      }
                                    />
                                    {opcionesEval.escalaPuntaje === 'libre' && (
                                      <div className="fichas-grupo">
                                        <label className="fichas-etiqueta" htmlFor="eval-puntaje-libre">
                                          Total libre (opcional)
                                        </label>
                                        <input
                                          id="eval-puntaje-libre"
                                          type="number"
                                          min={1}
                                          max={1000}
                                          step="any"
                                          className="fichas-input"
                                          placeholder="Vacío = 1 pt por pregunta"
                                          value={opcionesEval.puntajeLibre ?? ''}
                                          onChange={(e) => {
                                            const raw = e.target.value.trim();
                                            const num = raw === '' ? undefined : Number(raw);
                                            cambiarOpcionEval(
                                              'puntajeLibre',
                                              num !== undefined && Number.isFinite(num) && num > 0 ? num : undefined,
                                            );
                                          }}
                                        />
                                        <p className="meta">
                                          Déjelo vacío para asignar 1 punto por pregunta, o escriba un total (por ejemplo 20 o 50).
                                        </p>
                                      </div>
                                    )}
                                  </div>
                                )}
                                {evaluacion.esOralInicial ? (
                                  <p className="fichas-tipo-nota">
                                    En 1.° el total aparece arriba y los puntos de cada pregunta van solo en la clave del docente. El guion de lectura va en la hoja final.
                                  </p>
                                ) : (
                                  <CasillaFicha
                                    id="eval-opt-lectura-guiada"
                                    etiqueta="Incluir guion de lectura guiada (hoja del docente)"
                                    detalle="Apagada de entrada desde 2.° porque la prueba es escrita; actívela si va a dictar los enunciados."
                                    marcado={Boolean(opcionesEval.lecturaGuiada)}
                                    alCambiar={(v) => cambiarOpcionEval('lecturaGuiada', v)}
                                  />
                                )}
                              </>
                            )}
                          </div>
                        </>
                      ) : (
                        <p className="sec">Preparando las preguntas del tema…</p>
                      )}
                    </Panel>
                  ) : familia === 'guia' ? (
                    <Panel titulo="2 · Contenido de la guía">
                      {opcionesGuia && contenidoAdaptado && guia ? (
                        <>
                          <div className="fichas-grupo">
                            <span className="fichas-etiqueta">Extensión del cuadernillo</span>
                            <GrupoBotones<ExtensionGuia>
                              etiqueta="Extensión de la guía"
                              valores={['completa', 'compacta']}
                              valor={opcionesGuia.extension}
                              elegir={(v) => cambiarOpcionGuia('extension', v)}
                              texto={(v) => (v === 'completa' ? 'Completa (4 páginas)' : 'Compacta (2 páginas)')}
                            />
                          </div>

                          <div className="fichas-grupo">
                            <label className="fichas-etiqueta" htmlFor="guia-metas">
                              Lo que vas a aprender (1 meta por línea · solo en este navegador)
                            </label>
                            <textarea
                              id="guia-metas"
                              className="fichas-textarea"
                              value={opcionesGuia.metasEditables.join('\n')}
                              onChange={(e) => actualizarMetasGuia(e.target.value)}
                            />
                            <div>
                              <Boton variante="texto" onClick={restaurarMetasGuia}>
                                Restaurar metas del tema
                              </Boton>
                            </div>
                          </div>

                          <div className="fichas-grupo">
                            <span className="fichas-etiqueta">Bloques de práctica</span>
                            <div className="fichas-guia-bloques">
                              <div className="fichas-guia-bloque">
                                <label className="fichas-etiqueta" htmlFor="guia-bloque-0">
                                  1. Empieza aquí (Página 1 · Fácil)
                                </label>
                                <select
                                  id="guia-bloque-0"
                                  className="fichas-select"
                                  value={opcionesGuia.tiposBloques[0] ?? tiposCompactosGuia[0]?.id ?? ''}
                                  onChange={(e) => cambiarBloqueGuia(0, e.target.value as TipoFichaId)}
                                >
                                  {tiposCompactosGuia.map((t) => (
                                    <option key={t.id} value={t.id}>
                                      {t.nombre}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              {opcionesGuia.extension === 'compacta' ? (
                                <div className="fichas-guia-bloque">
                                  <label className="fichas-etiqueta" htmlFor="guia-bloque-1">
                                    2. Practica lo aprendido (Página 2 · Medio)
                                  </label>
                                  <select
                                    id="guia-bloque-1"
                                    className="fichas-select"
                                    value={
                                      idsCompactosGuia.has(opcionesGuia.tiposBloques[1])
                                        ? opcionesGuia.tiposBloques[1]
                                        : (tiposCompactosGuia[1]?.id ?? tiposCompactosGuia[0]?.id ?? '')
                                    }
                                    onChange={(e) => cambiarBloqueGuia(1, e.target.value as TipoFichaId)}
                                  >
                                    {tiposCompactosGuia.map((t) => (
                                      <option key={t.id} value={t.id}>
                                        {t.nombre}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              ) : (
                                <>
                                  <div className="fichas-guia-bloque">
                                    <label className="fichas-etiqueta" htmlFor="guia-bloque-1">
                                      Página 2 · Bloque A (Medio)
                                    </label>
                                    <select
                                      id="guia-bloque-1"
                                      className="fichas-select"
                                      value={opcionesGuia.tiposBloques[1] ?? tiposGuia[0]?.id ?? ''}
                                      onChange={(e) => cambiarBloqueGuia(1, e.target.value as TipoFichaId)}
                                    >
                                      {tiposGuia.map((t) => (
                                        <option key={t.id} value={t.id}>
                                          {t.nombre}
                                        </option>
                                      ))}
                                    </select>
                                    {esTipoPaginaCompletaGuia(opcionesGuia.tiposBloques[1]) ? (
                                      <p className="fichas-guia-nota-r1">
                                        «{nombreTipo(opcionesGuia.tiposBloques[1])}» ocupa toda la página 2 para que sea cómoda de resolver.
                                      </p>
                                    ) : (
                                      <>
                                        <label className="fichas-etiqueta" htmlFor="guia-bloque-2">
                                          Página 2 · Bloque B (Medio)
                                        </label>
                                        <select
                                          id="guia-bloque-2"
                                          className="fichas-select"
                                          value={
                                            idsCompactosGuia.has(opcionesGuia.tiposBloques[2])
                                              ? opcionesGuia.tiposBloques[2]
                                              : (tiposCompactosGuia[0]?.id ?? '')
                                          }
                                          onChange={(e) => cambiarBloqueGuia(2, e.target.value as TipoFichaId)}
                                        >
                                          {tiposCompactosGuia.map((t) => (
                                            <option key={t.id} value={t.id}>
                                              {t.nombre}
                                            </option>
                                          ))}
                                        </select>
                                      </>
                                    )}
                                  </div>

                                  <div className="fichas-guia-bloque">
                                    <label className="fichas-etiqueta" htmlFor="guia-bloque-3">
                                      Página 3 · Bloque A (Reto)
                                    </label>
                                    <select
                                      id="guia-bloque-3"
                                      className="fichas-select"
                                      value={opcionesGuia.tiposBloques[3] ?? tiposGuia[0]?.id ?? ''}
                                      onChange={(e) => cambiarBloqueGuia(3, e.target.value as TipoFichaId)}
                                    >
                                      {tiposGuia.map((t) => (
                                        <option key={t.id} value={t.id}>
                                          {t.nombre}
                                        </option>
                                      ))}
                                    </select>
                                    {esTipoPaginaCompletaGuia(opcionesGuia.tiposBloques[3]) ? (
                                      <p className="fichas-guia-nota-r1">
                                        «{nombreTipo(opcionesGuia.tiposBloques[3])}» ocupa toda la página 3 para que sea cómoda de resolver.
                                      </p>
                                    ) : (
                                      <>
                                        <label className="fichas-etiqueta" htmlFor="guia-bloque-4">
                                          Página 3 · Bloque B (Reto)
                                        </label>
                                        <select
                                          id="guia-bloque-4"
                                          className="fichas-select"
                                          value={
                                            idsCompactosGuia.has(opcionesGuia.tiposBloques[4])
                                              ? opcionesGuia.tiposBloques[4]
                                              : (tiposCompactosGuia[0]?.id ?? '')
                                          }
                                          onChange={(e) => cambiarBloqueGuia(4, e.target.value as TipoFichaId)}
                                        >
                                          {tiposCompactosGuia.map((t) => (
                                            <option key={t.id} value={t.id}>
                                              {t.nombre}
                                            </option>
                                          ))}
                                        </select>
                                      </>
                                    )}
                                  </div>
                                </>
                              )}
                            </div>
                          </div>

                          <details className="fichas-detalles">
                            <summary>Ajustar reto final y nota para la casa</summary>
                            <div className="fichas-detalles__cuerpo">
                              <div className="fichas-grupo">
                                <label className="fichas-etiqueta" htmlFor="guia-reto-edit">
                                  Reto final (opcional · se guarda solo en este navegador)
                                </label>
                                <textarea
                                  id="guia-reto-edit"
                                  className="fichas-textarea"
                                  placeholder={guia.reto.consigna}
                                  value={opcionesGuia.retoEditable ?? ''}
                                  onChange={(e) => actualizarRetoGuia(e.target.value)}
                                />
                              </div>
                              <div className="fichas-grupo">
                                <label className="fichas-etiqueta" htmlFor="guia-nota-casa-edit">
                                  Nota para la casa (opcional · se guarda solo en este navegador)
                                </label>
                                <textarea
                                  id="guia-nota-casa-edit"
                                  className="fichas-textarea"
                                  placeholder={contenidoAdaptado.notaCasa.invitacion}
                                  value={opcionesGuia.notaCasaEditable ?? ''}
                                  onChange={(e) => actualizarNotaCasaGuia(e.target.value)}
                                />
                              </div>
                              <div>
                                <Boton variante="texto" onClick={restaurarTextosGuia}>
                                  Restaurar textos originales del tema
                                </Boton>
                              </div>
                            </div>
                          </details>
                        </>
                      ) : (
                        <p className="sec">Preparando el contenido de la guía…</p>
                      )}
                    </Panel>
                  ) : (
                  <Panel titulo="2 · Tipo de ficha">
                    {contexto && (
                      <div className="fichas-recomendadas" role="group" aria-label="Recomendadas para este tema">
                        <span className="fichas-etiqueta">Recomendadas para «{contexto.tituloTema}»</span>
                        <div className="fichas-recomendadas__fila">
                          {recomendadasPara(materiaActual, contexto.grado, `${contexto.tituloTema} ${contexto.temasPensum.join(' ')}`)
                            .map((id) => tiposDisponibles.find((x) => x.id === id))
                            .filter((x): x is NonNullable<typeof x> => !!x)
                            .map((x) => (
                              <button key={x.id} type="button" className="fichas-chip" aria-pressed={tipo === x.id} onClick={() => elegirTipo(x.id)}>
                                {x.nombre}
                              </button>
                            ))}
                        </div>
                      </div>
                    )}
                    <div className="fichas-tipos" role="group" aria-label="Tipo de ficha">
                      {tiposDisponibles.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          className="fichas-tipo-btn"
                          data-materia={matClave}
                          aria-pressed={tipo === t.id}
                          title={t.descripcion}
                          onMouseEnter={() => setTipoEnFoco(t.id)}
                          onMouseLeave={() => setTipoEnFoco(null)}
                          onFocus={() => setTipoEnFoco(t.id)}
                          onBlur={() => setTipoEnFoco(null)}
                          onClick={() => {
                            elegirTipo(t.id);
                            setPasoActivo(2);
                          }}
                        >
                          <span className="fichas-tipo-btn__icono" aria-hidden="true">
                            <Icono nombre={iconoTipoFicha(t.id)} tam={22} />
                          </span>
                          <strong>{t.nombre}</strong>
                        </button>
                      ))}
                    </div>
                    {tipoMostrado && (
                      <p className="fichas-tipo-nota" role="status">
                        {tipoMostrado.descripcion}
                      </p>
                    )}
                    {puedeActivarOrdenarConPropias && (
                      <details className="fichas-detalles">
                        <summary>Activar «Ordena la oración» con oraciones propias</summary>
                        <div className="fichas-detalles__cuerpo">
                          <div className="fichas-grupo">
                            <label className="fichas-etiqueta" htmlFor="opt-oraciones-activar">
                              Este tema aún no trae oraciones propias en su cartilla. Escriba una por línea (3 a 12 palabras · solo en este navegador):
                            </label>
                            <textarea
                              id="opt-oraciones-activar"
                              className="fichas-textarea"
                              placeholder={
                                materiaActual === 'Inglés'
                                  ? 'I wash my hands.\nBrush your teeth.'
                                  : 'El gato duerme en la cama.\nMi mamá prepara arepa.'
                              }
                              value={opciones.oracionesPropias ?? ''}
                              onChange={(e) => actualizarOracionesPropias(e.target.value)}
                            />
                          </div>
                        </div>
                      </details>
                    )}
                  </Panel>
                  )}
                  </div>

                  <div id="ficha-paso-3" onFocus={() => setPasoActivo(3)} onClick={() => setPasoActivo(3)}>
                  {familia === 'evaluacion' && opcionesEval && evaluacion ? (
                    <Panel titulo="3 · Papel, nombres y opciones">
                      <div className="fichas-grupo">
                        <span className="fichas-etiqueta">Tamaño del papel</span>
                        <GrupoBotones<Papel>
                          etiqueta="Tamaño del papel de la evaluación"
                          valores={['carta', 'oficio', 'a4']}
                          valor={opcionesEval.papel}
                          elegir={(v) => cambiarOpcionEval('papel', v)}
                          texto={(v) => `${PAPELES[v].nombre} · ${PAPELES[v].detalle}`}
                        />
                        <p className="meta">
                          Las evaluaciones salen en vertical, 1 página por hoja, con espacios cómodos para marcar y escribir.
                        </p>
                      </div>

                      <div className="fichas-grupo">
                        <label className="fichas-etiqueta" htmlFor="enc-institucion-eval">
                          Encabezado institucional (solo en este navegador)
                        </label>
                        <input
                          id="enc-institucion-eval"
                          type="text"
                          className="fichas-input"
                          placeholder="Nombre de la institución"
                          value={encabezado.institucion}
                          onChange={(e) => actualizarEncabezado('institucion', e.target.value)}
                        />
                        <div className="fichas-grid-2">
                          <input
                            type="text"
                            className="fichas-input"
                            aria-label="Grado o grupo"
                            placeholder="Grado / grupo"
                            value={encabezado.gradoGrupo}
                            onChange={(e) => actualizarEncabezado('gradoGrupo', e.target.value)}
                          />
                          <input
                            type="text"
                            className="fichas-input"
                            aria-label="Periodo"
                            placeholder="Periodo (ej. Periodo 1)"
                            value={encabezado.periodo}
                            onChange={(e) => actualizarEncabezado('periodo', e.target.value)}
                          />
                        </div>
                        <div className="fichas-logo-fila">
                          {encabezado.logoDataUrl && (
                            <img className="fichas-logo-previa" src={encabezado.logoDataUrl} alt="Logo institucional" />
                          )}
                          <label className="fichas-archivo-label">
                            {encabezado.logoDataUrl ? 'Cambiar logo' : 'Subir logo opcional'}
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                void subirLogo(e.target.files?.[0]);
                                e.target.value = '';
                              }}
                            />
                          </label>
                          {encabezado.logoDataUrl && (
                            <Boton
                              variante="texto"
                              onClick={() => actualizarEncabezado('logoDataUrl', undefined)}
                            >
                              Quitar logo
                            </Boton>
                          )}
                        </div>
                      </div>

                      <div className="fichas-grupo">
                        <span className="fichas-etiqueta">Nombre del niño (no se guarda en servidores)</span>
                        <GrupoBotones<ModoNombreNino>
                          etiqueta="Cómo mostrar el nombre del niño en la evaluación"
                          valores={['blanco', 'unico', 'lista', 'grupo']}
                          valor={modoNombre}
                          elegir={(v) => {
                            setModoNombre(v);
                            setIndicePreviaNino(0);
                          }}
                          texto={(v) =>
                            v === 'blanco'
                              ? 'Línea en blanco'
                              : v === 'unico'
                                ? 'Un nombre'
                                : v === 'lista'
                                  ? 'Pegar lista'
                                  : 'De mi grupo'
                          }
                        />
                        {modoNombre === 'unico' && (
                          <input
                            type="text"
                            className="fichas-input"
                            aria-label="Nombre del niño para la evaluación"
                            placeholder="Escriba el nombre solo para esta impresión"
                            value={nombreUnico}
                            onChange={(e) => setNombreUnico(e.target.value)}
                          />
                        )}
                        {modoNombre === 'lista' && (
                          <div className="fichas-ninos-caja">
                            <textarea
                              className="fichas-textarea"
                              aria-label="Lista de nombres (uno por línea)"
                              placeholder="Pegue aquí un nombre por línea; solo vive en este navegador mientras imprime."
                              value={textoListaNombres}
                              onChange={(e) => {
                                setTextoListaNombres(e.target.value);
                                setIndicePreviaNino(0);
                              }}
                            />
                            <p className="meta">
                              {listaNombresPegada.length > 0
                                ? `Saldrán ${totalPaginasEval} páginas en total para ${listaNombresPegada.length} ${listaNombresPegada.length === 1 ? 'nombre' : 'nombres'}${evaluacion.versionesAB && opcionesEval.modoSalida === 'ambas' && listaNombresPegada.length > 1 ? ' (alternando A, B, A, B…)' : ''}.`
                                : 'Mientras la lista esté vacía, la evaluación saldrá con la línea de nombre en blanco.'}
                            </p>
                          </div>
                        )}
                        {modoNombre === 'grupo' && (
                          <div className="fichas-ninos-caja">
                            {grupos === null ? (
                              <p className="meta">Cargando sus grupos…</p>
                            ) : grupos.length === 0 ? (
                              <p className="meta">
                                Todavía no tiene grupos con niños cargados en este aparato, así que la evaluación saldrá con el renglón de nombre en blanco.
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
                                      ? `Saldrán ${totalPaginasEval} páginas en total para ${ninos.length} niños${evaluacion.versionesAB && opcionesEval.modoSalida === 'ambas' && ninos.length > 1 ? ' (alternando A, B, A, B…)' : ''}.`
                                      : 'Este grupo todavía no tiene niños activos.'}
                                </p>
                              </>
                            )}
                          </div>
                        )}
                      </div>

                      {totalPaginasEval > 40 && (
                        <p className="fichas-aviso-memoria" role="status">
                          Son {totalPaginasEval} páginas en total. En celular o tableta conviene usar <strong>Descargar PDF</strong> (arma una página a la vez para cuidar la memoria) en lugar de Imprimir directo.
                        </p>
                      )}

                      <CasillaFicha
                        id="eval-opt-tinta"
                        etiqueta="Ahorrar tinta (blanco y negro)"
                        detalle="Viene marcado para que la evaluación salga nítida en impresora o fotocopia."
                        marcado={opcionesEval.ahorrarTinta}
                        alCambiar={(v) => cambiarOpcionEval('ahorrarTinta', v)}
                      />
                      <CasillaFicha
                        id="eval-opt-respuestas"
                        etiqueta="Hoja del docente (guion de lectura y respuestas)"
                        detalle="Sale una sola vez al final del PDF, sin nombres de niños, con el guion para dictar (si aplica), la clave comparativa y la lista de cotejo."
                        marcado={opcionesEval.incluirRespuestas}
                        alCambiar={(v) => {
                          cambiarOpcionEval('incluirRespuestas', v);
                          if (!v && vistaEval === 'docente') setVistaEval('A');
                        }}
                      />
                    </Panel>
                  ) : familia === 'guia' && opcionesGuia ? (
                    <Panel titulo="3 · Papel, nombres y opciones">
                      <div className="fichas-grupo">
                        <span className="fichas-etiqueta">Tamaño del papel</span>
                        <GrupoBotones<Papel>
                          etiqueta="Tamaño del papel de la guía"
                          valores={['carta', 'oficio', 'a4']}
                          valor={opcionesGuia.papel}
                          elegir={(v) => cambiarOpcionGuia('papel', v)}
                          texto={(v) => `${PAPELES[v].nombre} · ${PAPELES[v].detalle}`}
                        />
                        <p className="meta">
                          Las guías salen en vertical, 1 página por hoja, para leer y escribir con comodidad.
                        </p>
                      </div>

                      <div className="fichas-grupo">
                        <label className="fichas-etiqueta" htmlFor="enc-institucion-guia">
                          Encabezado institucional (solo en este navegador)
                        </label>
                        <input
                          id="enc-institucion-guia"
                          type="text"
                          className="fichas-input"
                          placeholder="Nombre de la institución"
                          value={encabezado.institucion}
                          onChange={(e) => actualizarEncabezado('institucion', e.target.value)}
                        />
                        <div className="fichas-grid-2">
                          <input
                            type="text"
                            className="fichas-input"
                            aria-label="Grado o grupo"
                            placeholder="Grado / grupo"
                            value={encabezado.gradoGrupo}
                            onChange={(e) => actualizarEncabezado('gradoGrupo', e.target.value)}
                          />
                          <input
                            type="text"
                            className="fichas-input"
                            aria-label="Periodo"
                            placeholder="Periodo (ej. Periodo 1)"
                            value={encabezado.periodo}
                            onChange={(e) => actualizarEncabezado('periodo', e.target.value)}
                          />
                        </div>
                        <div className="fichas-logo-fila">
                          {encabezado.logoDataUrl && (
                            <img className="fichas-logo-previa" src={encabezado.logoDataUrl} alt="Logo institucional" />
                          )}
                          <label className="fichas-archivo-label">
                            {encabezado.logoDataUrl ? 'Cambiar logo' : 'Subir logo opcional'}
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                void subirLogo(e.target.files?.[0]);
                                e.target.value = '';
                              }}
                            />
                          </label>
                          {encabezado.logoDataUrl && (
                            <Boton
                              variante="texto"
                              onClick={() => actualizarEncabezado('logoDataUrl', undefined)}
                            >
                              Quitar logo
                            </Boton>
                          )}
                        </div>
                      </div>

                      <div className="fichas-grupo">
                        <span className="fichas-etiqueta">Nombre del niño (no se guarda en servidores)</span>
                        <GrupoBotones<ModoNombreNino>
                          etiqueta="Cómo mostrar el nombre del niño en la guía"
                          valores={['blanco', 'unico', 'lista', 'grupo']}
                          valor={modoNombre}
                          elegir={(v) => {
                            setModoNombre(v);
                            setIndicePreviaNino(0);
                          }}
                          texto={(v) =>
                            v === 'blanco'
                              ? 'Línea en blanco'
                              : v === 'unico'
                                ? 'Un nombre'
                                : v === 'lista'
                                  ? 'Pegar lista'
                                  : 'De mi grupo'
                          }
                        />
                        {modoNombre === 'unico' && (
                          <input
                            type="text"
                            className="fichas-input"
                            aria-label="Nombre del niño para la guía"
                            placeholder="Escriba el nombre solo para esta impresión"
                            value={nombreUnico}
                            onChange={(e) => setNombreUnico(e.target.value)}
                          />
                        )}
                        {modoNombre === 'lista' && (
                          <div className="fichas-ninos-caja">
                            <textarea
                              className="fichas-textarea"
                              aria-label="Lista de nombres (uno por línea)"
                              placeholder="Pegue aquí un nombre por línea; solo vive en este navegador mientras imprime."
                              value={textoListaNombres}
                              onChange={(e) => {
                                setTextoListaNombres(e.target.value);
                                setIndicePreviaNino(0);
                              }}
                            />
                            <p className="meta">
                              {listaNombresPegada.length > 0
                                ? `Saldrán ${totalPaginasGuia} páginas en total para ${listaNombresPegada.length} ${listaNombresPegada.length === 1 ? 'nombre' : 'nombres'}.`
                                : 'Mientras la lista esté vacía, la guía saldrá con la línea de nombre en blanco.'}
                            </p>
                          </div>
                        )}
                        {modoNombre === 'grupo' && (
                          <div className="fichas-ninos-caja">
                            {grupos === null ? (
                              <p className="meta">Cargando sus grupos…</p>
                            ) : grupos.length === 0 ? (
                              <p className="meta">
                                Todavía no tiene grupos con niños cargados en este aparato, así que la guía saldrá con el renglón de nombre en blanco.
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
                                      ? `Saldrán ${totalPaginasGuia} páginas en total para ${ninos.length} niños.`
                                      : 'Este grupo todavía no tiene niños activos.'}
                                </p>
                              </>
                            )}
                          </div>
                        )}
                      </div>

                      {totalPaginasGuia > 40 && (
                        <p className="fichas-aviso-memoria" role="status">
                          Son {totalPaginasGuia} páginas en total. En celular o tableta conviene usar <strong>Descargar PDF</strong> (arma una página a la vez para cuidar la memoria) en lugar de Imprimir directo.
                        </p>
                      )}

                      <CasillaFicha
                        id="guia-opt-tinta"
                        etiqueta="Ahorrar tinta (blanco y negro)"
                        detalle="Viene marcado para que la guía salga nítida en cualquier impresora o fotocopia."
                        marcado={opcionesGuia.ahorrarTinta}
                        alCambiar={(v) => cambiarOpcionGuia('ahorrarTinta', v)}
                      />
                      <CasillaFicha
                        id="guia-opt-autoeval"
                        etiqueta="Tabla ¿Cómo me fue? (caritas)"
                        detalle="Incluye las preguntas del tema con tres caritas para que el niño se evalúe."
                        marcado={opcionesGuia.incluirAutoevaluacion}
                        alCambiar={(v) => cambiarOpcionGuia('incluirAutoevaluacion', v)}
                      />
                      <CasillaFicha
                        id="guia-opt-casa"
                        etiqueta="Nota para la casa recortable"
                        detalle="Cierra la última página con una recomendación sencilla para la familia."
                        marcado={opcionesGuia.incluirNotaCasa}
                        alCambiar={(v) => cambiarOpcionGuia('incluirNotaCasa', v)}
                      />
                      <CasillaFicha
                        id="guia-opt-respuestas"
                        etiqueta="Hoja de respuestas del docente"
                        detalle="Sale una sola vez al final del PDF, incluso si imprime una guía por niño."
                        marcado={opcionesGuia.incluirRespuestas}
                        alCambiar={(v) => cambiarOpcionGuia('incluirRespuestas', v)}
                      />
                    </Panel>
                  ) : (
                  <>
                  <Panel titulo="3 · Opciones">
                    {capacidad && ficha && (
                      <div className="fichas-grupo">
                        <span className="fichas-etiqueta" id="ficha-cantidad-etiqueta">
                          {ETIQUETA_CANTIDAD[tipo] ?? 'Ejercicios en la hoja'}
                        </span>
                        <div className="fichas-cantidad" role="group" aria-labelledby="ficha-cantidad-etiqueta">
                          <button
                            type="button"
                            className="boton boton--secundario fichas-cantidad__mas"
                            aria-label="Quitar uno"
                            disabled={contarEjercicios(ficha) <= capacidad.min}
                            onClick={() => {
                              setOpciones((prev) => ({ ...prev, cantidadManual: true, cantidad: Math.max(capacidad.min, contarEjercicios(ficha) - 1) }));
                              setAviso('');
                            }}
                          >
                            −
                          </button>
                          <output className="fichas-cantidad__valor" aria-live="polite">{contarEjercicios(ficha)}</output>
                          <button
                            type="button"
                            className="boton boton--secundario fichas-cantidad__mas"
                            aria-label="Agregar uno"
                            disabled={contarEjercicios(ficha) >= capacidad.max + 4}
                            onClick={() => {
                              setOpciones((prev) => ({ ...prev, cantidadManual: true, cantidad: contarEjercicios(ficha) + 1 }));
                              setAviso('');
                            }}
                          >
                            +
                          </button>
                          <button
                            type="button"
                            className="boton boton--secundario"
                            aria-pressed={!opciones.cantidadManual}
                            onClick={() => {
                              setOpciones((prev) => ({ ...prev, cantidadManual: false, cantidad: capacidad.llena }));
                              setAviso('');
                            }}
                          >
                            Llenar la hoja
                          </button>
                        </div>
                        <p className="meta">
                          {tipo !== 'colorear-clave' && contarEjercicios(ficha) < Math.min(opciones.cantidad, capacidad.llena)
                            ? 'Este tema trae pocos ejercicios, así que cada uno sale más grande para llenar la hoja.'
                            : `Con este papel caben unos ${capacidad.llena}. Con menos, cada ejercicio sale más grande.`}
                        </p>
                      </div>
                    )}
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
                            valores={['suma', 'resta', 'mixta', 'multiplicacion', 'division']}
                            valor={opciones.operacion}
                            elegir={(v) => cambiarOpcion('operacion', v)}
                            texto={(v) => (v === 'suma' ? 'Sumas' : v === 'resta' ? 'Restas' : v === 'multiplicacion' ? 'Multiplicar' : v === 'division' ? 'Dividir' : 'Sumas y restas')}
                          />
                        </div>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Rango</span>
                          <GrupoBotones
                            etiqueta="Rango numérico"
                            valores={contexto && (topeDelTema(contexto) ?? 0) > 99 ? [10, 20, 99, topeDelTema(contexto)!] : [10, 20, 99]}
                            valor={opciones.rangoMax <= 10 ? 10 : opciones.rangoMax <= 20 ? 20 : opciones.rangoMax <= 99 ? 99 : opciones.rangoMax}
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

                    {(tipo === 'sopa-letras' || tipo === 'laberinto') && (
                      <div className="fichas-grupo">
                        <span className="fichas-etiqueta">Nivel</span>
                        <GrupoBotones<Dificultad>
                          etiqueta="Nivel"
                          valores={['basica', 'media', 'alta']}
                          valor={opciones.dificultad}
                          elegir={(v) => cambiarOpcion('dificultad', v)}
                          texto={(v) =>
                            tipo === 'sopa-letras'
                              ? v === 'basica' ? 'Fácil: → y ↓' : v === 'media' ? 'Medio: con diagonales' : 'Difícil: en todas las direcciones'
                              : v === 'basica' ? 'Fácil: pasillos anchos' : v === 'media' ? 'Medio' : 'Difícil: muy enredado'
                          }
                        />
                      </div>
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
                            {laminasDisponibles !== null && laminasVisibles.length === 0 ? (
                              <div className="fichas-ninos-caja">
                                <p className="meta">
                                  Las láminas de paisajes no están cargadas en este paquete; puede usar Dibujos del entorno.
                                </p>
                                <Boton
                                  variante="secundario"
                                  onClick={() => cambiarOpcion('modoColorear', 'objetos')}
                                >
                                  Pasar a dibujos del entorno
                                </Boton>
                              </div>
                            ) : (
                              <GrupoBotones
                                etiqueta="Elegir lámina"
                                valores={laminasVisibles.map((l) => l.id)}
                                valor={opciones.laminaId}
                                elegir={(v) => cambiarOpcion('laminaId', v)}
                                texto={(id) => laminasVisibles.find((l) => l.id === id)?.titulo ?? id}
                              />
                            )}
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

                    {tipo === 'relacionar' && (
                      <>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Modo de relación</span>
                          <GrupoBotones<ModoRelacionar>
                            etiqueta="Modo de relación"
                            valores={['imagen-palabra', 'numero-cantidad', 'operacion-resultado', 'palabra-definicion']}
                            valor={opciones.modoRelacionar}
                            elegir={(v) => cambiarOpcion('modoRelacionar', v)}
                            texto={(v) =>
                              v === 'imagen-palabra'
                                ? 'Imagen y palabra'
                                : v === 'numero-cantidad'
                                  ? 'Número y cantidad'
                                  : v === 'operacion-resultado'
                                    ? 'Operación y resultado'
                                    : 'Palabra y definición'
                            }
                          />
                        </div>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Dificultad</span>
                          <GrupoBotones<Dificultad>
                            etiqueta="Dificultad"
                            valores={['basica', 'media', 'alta']}
                            valor={opciones.dificultad}
                            elegir={(v) => cambiarOpcion('dificultad', v)}
                            texto={(v) => (v === 'basica' ? 'Básica' : v === 'media' ? 'Media' : 'Alta')}
                          />
                        </div>
                      </>
                    )}

                    {tipo === 'secuencia-numerica' && (
                      <>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Presentación</span>
                          <GrupoBotones<ModoSecuencia>
                            etiqueta="Presentación de la secuencia"
                            valores={['fila', 'tren', 'camino', 'anterior-siguiente']}
                            valor={opciones.modoSecuencia}
                            elegir={(v) => cambiarOpcion('modoSecuencia', v)}
                            texto={(v) =>
                              v === 'fila'
                                ? 'Fila'
                                : v === 'tren'
                                  ? 'Tren'
                                  : v === 'camino'
                                    ? 'Camino'
                                    : 'Anterior y siguiente'
                            }
                          />
                        </div>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Dificultad</span>
                          <GrupoBotones<Dificultad>
                            etiqueta="Dificultad de la secuencia"
                            valores={['basica', 'media', 'alta']}
                            valor={opciones.dificultad}
                            elegir={(v) => cambiarOpcion('dificultad', v)}
                            texto={(v) => (v === 'basica' ? 'Básica' : v === 'media' ? 'Media' : 'Alta')}
                          />
                        </div>
                      </>
                    )}

                    {tipo === 'unir-puntos' && (
                      <>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Silueta</span>
                          <GrupoBotones<SiluetaPuntosId>
                            etiqueta="Elegir silueta"
                            valores={SILUETAS_PUNTOS.map((s) => s.id)}
                            valor={opciones.siluetaPuntosId}
                            elegir={(v) => cambiarOpcion('siluetaPuntosId', v)}
                            texto={(id) => SILUETAS_PUNTOS.find((s) => s.id === id)?.nombre ?? id}
                          />
                        </div>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Dificultad</span>
                          <GrupoBotones<Dificultad>
                            etiqueta="Dificultad de puntos"
                            valores={['basica', 'media', 'alta']}
                            valor={opciones.dificultad}
                            elegir={(v) => cambiarOpcion('dificultad', v)}
                            texto={(v) => (v === 'basica' ? 'Básica' : v === 'media' ? 'Media' : 'Alta')}
                          />
                        </div>
                        <CasillaFicha
                          id="opt-renglon-puntos"
                          etiqueta="Agregar renglón para nombrar la figura"
                          marcado={opciones.renglonLibre}
                          alCambiar={(v) => cambiarOpcion('renglonLibre', v)}
                        />
                      </>
                    )}

                    {tipo === 'completar-palabra' && (
                      <div className="fichas-grupo">
                        <span className="fichas-etiqueta">Dificultad</span>
                        <GrupoBotones<Dificultad>
                          etiqueta="Dificultad para completar"
                          valores={['basica', 'media', 'alta']}
                          valor={opciones.dificultad}
                          elegir={(v) => cambiarOpcion('dificultad', v)}
                          texto={(v) => (v === 'basica' ? 'Básica (4 palabras)' : v === 'media' ? 'Media (6 palabras)' : 'Alta (con distractores)')}
                        />
                      </div>
                    )}

                    {tipo === 'colorear-clave' && (
                      <>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Etiquetas del mosaico</span>
                          <GrupoBotones<ModoClave>
                            etiqueta="Etiquetas del mosaico"
                            valores={['figuras', 'silabas', 'numeros', 'palabras']}
                            valor={opciones.modoClave}
                            elegir={(v) => cambiarOpcion('modoClave', v)}
                            texto={(v) =>
                              v === 'figuras'
                                ? 'Figuras'
                                : v === 'silabas'
                                  ? 'Sílabas'
                                  : v === 'numeros'
                                    ? 'Números'
                                    : 'Palabras'
                            }
                          />
                        </div>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Tamaño y dificultad</span>
                          <GrupoBotones<Dificultad>
                            etiqueta="Tamaño del mosaico"
                            valores={['basica', 'media', 'alta']}
                            valor={opciones.dificultad}
                            elegir={(v) => cambiarOpcion('dificultad', v)}
                            texto={(v) => (v === 'basica' ? '4×4 (3 colores)' : v === 'media' ? '5×5 (4 colores)' : '6×6 (5 colores)')}
                          />
                        </div>
                      </>
                    )}

                    {tipo === 'texto-punteado' && (
                      <>
                        <div className="fichas-grupo">
                          <label className="fichas-etiqueta" htmlFor="opt-texto-punteado">
                            Texto para repasar (hasta 12 caracteres)
                          </label>
                          <input
                            id="opt-texto-punteado"
                            type="text"
                            maxLength={16}
                            className="fichas-input"
                            value={opciones.textoPunteado}
                            placeholder="Ej. a e i o u"
                            onChange={(e) => cambiarOpcion('textoPunteado', e.target.value.slice(0, 16))}
                          />
                        </div>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Estilo del trazo</span>
                          <GrupoBotones<EstiloPunteado>
                            etiqueta="Estilo del texto punteado"
                            valores={['puntos', 'fantasma']}
                            valor={opciones.estiloPunteado}
                            elegir={(v) => cambiarOpcion('estiloPunteado', v)}
                            texto={(v) => (v === 'puntos' ? 'Puntillismo' : 'Trazo fantasma')}
                          />
                        </div>
                        <div className="fichas-grupo">
                          <span className="fichas-etiqueta">Tamaños y renglones</span>
                          <GrupoBotones<Dificultad>
                            etiqueta="Dificultad de texto punteado"
                            valores={['basica', 'media', 'alta']}
                            valor={opciones.dificultad}
                            elegir={(v) => cambiarOpcion('dificultad', v)}
                            texto={(v) => (v === 'basica' ? 'Grande' : v === 'media' ? 'Varios tamaños' : 'Más renglones libres')}
                          />
                        </div>
                        <CasillaFicha
                          id="opt-punteado-nombre"
                          etiqueta="Usar el nombre del niño como texto punteado"
                          detalle="Cuando escriba o pegue nombres abajo, cada hoja saldrá con ese nombre sin guardarlo."
                          marcado={opciones.usarNombreEnPunteado}
                          alCambiar={(v) => cambiarOpcion('usarNombreEnPunteado', v)}
                        />
                      </>
                    )}

                    {tipo === 'monedas-billetes' && contexto && (
                      <div className="fichas-grupo">
                        {contexto.grado <= 0 ? (
                          <p className="fichas-tipo-nota">
                            En Transición los niños escuchan al docente y encierran la moneda indicada, sin leer ni escribir números. El dictado sale en la hoja de respuestas.
                          </p>
                        ) : (
                          <>
                            <span className="fichas-etiqueta">Tipo de ejercicio con dinero colombiano</span>
                            <GrupoBotones<ModoMonedas>
                              etiqueta="Modo de monedas y billetes"
                              valores={modosMonedasParaGrado(contexto.grado)}
                              valor={
                                opciones.modoMonedas && modosMonedasParaGrado(contexto.grado).includes(opciones.modoMonedas)
                                  ? opciones.modoMonedas
                                  : modosMonedasParaGrado(contexto.grado)[0]
                              }
                              elegir={(v) => cambiarOpcion('modoMonedas', v)}
                              texto={(v) =>
                                v === 'contar'
                                  ? 'Contar cuánto hay'
                                  : v === 'pagar'
                                    ? 'Pagar un precio'
                                    : v === 'vueltas'
                                      ? 'Dar las vueltas'
                                      : 'Reconocer monedas'
                              }
                            />
                            <p className="meta">
                              {contexto.grado <= 2
                                ? 'Rango del grado: solo monedas vigentes ($50 a $1.000) hasta $1.000.'
                                : contexto.grado === 3
                                  ? 'Rango del grado: monedas y billetes vigentes hasta $10.000.'
                                  : contexto.grado === 4
                                    ? 'Rango del grado: monedas y billetes vigentes hasta $50.000.'
                                    : 'Rango del grado: monedas y billetes vigentes hasta $100.000.'}
                            </p>
                          </>
                        )}
                      </div>
                    )}

                    {tipo === 'relojes' && contexto && (
                      <div className="fichas-grupo">
                        {contexto.grado <= 0 ? (
                          <p className="fichas-tipo-nota">
                            En Transición los niños escuchan la hora en punto y encierran el reloj correcto entre tres opciones. El dictado sale en la hoja de respuestas.
                          </p>
                        ) : (
                          <>
                            <span className="fichas-etiqueta">Tipo de ejercicio con relojes</span>
                            <GrupoBotones<ModoRelojes>
                              etiqueta="Modo de relojes"
                              valores={modosRelojesParaGrado(contexto.grado)}
                              valor={
                                opciones.modoRelojes && modosRelojesParaGrado(contexto.grado).includes(opciones.modoRelojes)
                                  ? opciones.modoRelojes
                                  : modosRelojesParaGrado(contexto.grado)[0]
                              }
                              elegir={(v) => cambiarOpcion('modoRelojes', v)}
                              texto={(v) =>
                                v === 'leer'
                                  ? 'Leer la hora'
                                  : v === 'dibujar'
                                    ? 'Dibujar manecillas'
                                    : v === 'transcurrido'
                                      ? 'Tiempo transcurrido'
                                      : 'Encerrar reloj'
                              }
                            />
                            <p className="meta">
                              {contexto.grado === 1
                                ? '1.°: horas en punto y media (:00 y :30).'
                                : contexto.grado === 2
                                  ? '2.°: en punto, cuartos y media (:00, :15, :30, :45).'
                                  : contexto.grado === 3
                                    ? '3.°: intervalos de 5 minutos.'
                                    : '4.° y 5.°: minuto exacto y cálculo de tiempo transcurrido.'}
                            </p>
                          </>
                        )}
                      </div>
                    )}

                    {tipo === 'recta-numerica' && contexto && (
                      <div className="fichas-grupo">
                        {contexto.grado <= 0 ? (
                          <p className="fichas-tipo-nota">
                            En Transición la recta va de 0 a 10 con los saltos dibujados para seguir con el dedo y encerrar la llegada, sin escribir números.
                          </p>
                        ) : (
                          <>
                            <span className="fichas-etiqueta">Tipo de ejercicio en la recta</span>
                            <GrupoBotones<ModoRecta>
                              etiqueta="Modo de recta numérica"
                              valores={modosRectaParaGrado(contexto.grado)}
                              valor={
                                opciones.modoRecta && modosRectaParaGrado(contexto.grado).includes(opciones.modoRecta)
                                  ? opciones.modoRecta
                                  : modosRectaParaGrado(contexto.grado)[0]
                              }
                              elegir={(v) => cambiarOpcion('modoRecta', v)}
                              texto={(v) =>
                                v === 'completar'
                                  ? 'Completar números'
                                  : v === 'saltos'
                                    ? 'Saltos de suma y resta'
                                    : 'Decimales y fracciones'
                              }
                            />
                          </>
                        )}
                      </div>
                    )}

                    {tipo === 'ordenar-oracion' && contexto && (
                      <div className="fichas-grupo">
                        <label className="fichas-etiqueta" htmlFor="opt-oraciones-propias">
                          Oraciones propias del docente (opcional · 1 por línea · solo en este navegador)
                        </label>
                        <textarea
                          id="opt-oraciones-propias"
                          className="fichas-textarea"
                          placeholder={
                            (contexto.oraciones?.length ?? 0) > 0
                              ? 'Si lo deja vacío, se usan las oraciones reales de este tema.'
                              : 'Escriba una oración por línea (entre 3 y 12 palabras).'
                          }
                          value={opciones.oracionesPropias ?? ''}
                          onChange={(e) => actualizarOracionesPropias(e.target.value)}
                        />
                        {parsearOracionesDocente(opciones.oracionesPropias).length > 0 && (contexto.oraciones?.length ?? 0) > 0 && (
                          <div>
                            <Boton variante="texto" onClick={() => actualizarOracionesPropias('')}>
                              Usar las oraciones del tema
                            </Boton>
                          </div>
                        )}
                        <p className="meta">
                          {contexto.grado === 1
                            ? 'En 1.° lleva dibujo de apoyo (si el tema tiene), marca 1 en la primera palabra y nota para lectura oral en la hoja de respuestas.'
                            : contexto.grado === 2
                              ? 'En 2.° lleva marca 1 en la primera tarjeta y pauta de 3 líneas.'
                              : 'Desde 3.° sale sin pista inicial y conserva «I» siempre en mayúscula en inglés.'}
                        </p>
                      </div>
                    )}
                  </Panel>

                  <Panel titulo="4. Papel, encabezado y copias">
                    <div className="fichas-grupo">
                      <span className="fichas-etiqueta">Tamaño del papel</span>
                      <GrupoBotones<Papel>
                        etiqueta="Tamaño del papel"
                        valores={['carta', 'oficio', 'a4']}
                        valor={opciones.papel}
                        elegir={(v) => cambiarOpcion('papel', v)}
                        texto={(v) => `${PAPELES[v].nombre} · ${PAPELES[v].detalle}`}
                      />
                    </div>

                    <div className="fichas-grupo">
                      <span className="fichas-etiqueta">Orientación de la hoja</span>
                      <GrupoBotones<Orientacion>
                        etiqueta="Orientación de la hoja"
                        valores={['vertical', 'horizontal']}
                        valor={opciones.orientacion}
                        elegir={(v) => cambiarOpcion('orientacion', v)}
                        texto={(v) => (v === 'vertical' ? 'Vertical (a lo alto)' : 'Horizontal (a lo ancho)')}
                      />
                    </div>

                    <div className="fichas-grupo">
                      <span className="fichas-etiqueta">Fichas por hoja</span>
                      <GrupoBotones<HojasPorPagina>
                        etiqueta="Fichas por hoja"
                        valores={[1, 2]}
                        valor={opciones.hojasPorPagina}
                        elegir={(v) =>
                          setOpciones((prev) => ({
                            ...prev,
                            hojasPorPagina: v,
                            // Dos fichas iguales para cortar caben mejor lado a lado: la hoja pasa a horizontal.
                            orientacion: v === 2 && prev.hojasPorPagina === 1 ? 'horizontal' : v === 1 && prev.hojasPorPagina === 2 ? 'vertical' : prev.orientacion,
                          }))
                        }
                        texto={(v) => (v === 1 ? '1 ficha por hoja' : '2 iguales por hoja (para cortar)')}
                      />
                    </div>

                    {!compatFormato.compatible && compatFormato.motivo && (
                      <div className="fichas-ninos-caja" role="status">
                        <p className="meta">{compatFormato.motivo}</p>
                        <div className="armar-opciones">
                          {compatFormato.formatoSugerido && (
                            <Boton
                              variante="secundario"
                              onClick={() =>
                                setOpciones((prev) => ({
                                  ...prev,
                                  orientacion: compatFormato.formatoSugerido!.orientacion,
                                  hojasPorPagina: compatFormato.formatoSugerido!.hojasPorPagina,
                                }))
                              }
                            >
                              Pasar a 2 por hoja horizontal
                            </Boton>
                          )}
                          <Boton
                            variante="secundario"
                            onClick={() =>
                              setOpciones((prev) => ({
                                ...prev,
                                orientacion: 'vertical',
                                hojasPorPagina: 1,
                              }))
                            }
                          >
                            Pasar a 1 ficha por hoja
                          </Boton>
                        </div>
                      </div>
                    )}

                    <div className="fichas-grupo">
                      <label className="fichas-etiqueta" htmlFor="enc-institucion">
                        Encabezado institucional (solo en este navegador)
                      </label>
                      <input
                        id="enc-institucion"
                        type="text"
                        className="fichas-input"
                        placeholder="Nombre de la institución"
                        value={encabezado.institucion}
                        onChange={(e) => actualizarEncabezado('institucion', e.target.value)}
                      />
                      <div className="fichas-grid-2">
                        <input
                          type="text"
                          className="fichas-input"
                          aria-label="Grado o grupo"
                          placeholder="Grado / grupo"
                          value={encabezado.gradoGrupo}
                          onChange={(e) => actualizarEncabezado('gradoGrupo', e.target.value)}
                        />
                        <input
                          type="text"
                          className="fichas-input"
                          aria-label="Periodo"
                          placeholder="Periodo (ej. Periodo 1)"
                          value={encabezado.periodo}
                          onChange={(e) => actualizarEncabezado('periodo', e.target.value)}
                        />
                      </div>
                      <div className="fichas-logo-fila">
                        {encabezado.logoDataUrl && (
                          <img className="fichas-logo-previa" src={encabezado.logoDataUrl} alt="Logo institucional" />
                        )}
                        <label className="fichas-archivo-label">
                          {encabezado.logoDataUrl ? 'Cambiar logo' : 'Subir logo opcional'}
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              void subirLogo(e.target.files?.[0]);
                              e.target.value = '';
                            }}
                          />
                        </label>
                        {encabezado.logoDataUrl && (
                          <Boton
                            variante="texto"
                            onClick={() => actualizarEncabezado('logoDataUrl', undefined)}
                          >
                            Quitar logo
                          </Boton>
                        )}
                      </div>
                    </div>

                    <div className="fichas-grupo">
                      <span className="fichas-etiqueta">Nombre del niño (no se guarda en servidores)</span>
                      <GrupoBotones<ModoNombreNino>
                        etiqueta="Cómo mostrar el nombre del niño"
                        valores={['blanco', 'unico', 'lista', 'grupo']}
                        valor={modoNombre}
                        elegir={(v) => {
                          setModoNombre(v);
                          setIndicePreviaNino(0);
                        }}
                        texto={(v) =>
                          v === 'blanco'
                            ? 'Línea en blanco'
                            : v === 'unico'
                              ? 'Un nombre'
                              : v === 'lista'
                                ? 'Pegar lista'
                                : 'De mi grupo'
                        }
                      />
                      {modoNombre === 'unico' && (
                        <input
                          type="text"
                          className="fichas-input"
                          aria-label="Nombre del niño para la hoja"
                          placeholder="Escriba el nombre solo para esta impresión"
                          value={nombreUnico}
                          onChange={(e) => setNombreUnico(e.target.value)}
                        />
                      )}
                      {modoNombre === 'lista' && (
                        <div className="fichas-ninos-caja">
                          <textarea
                            className="fichas-textarea"
                            aria-label="Lista de nombres (uno por línea)"
                            placeholder="Pegue aquí un nombre por línea; solo vive en este navegador mientras imprime."
                            value={textoListaNombres}
                            onChange={(e) => {
                              setTextoListaNombres(e.target.value);
                              setIndicePreviaNino(0);
                            }}
                          />
                          <p className="meta">
                            {listaNombresPegada.length > 0
                              ? `Saldrán ${paginasImpresion.length} ${paginasImpresion.length === 1 ? 'hoja' : 'hojas'} para ${listaNombresPegada.length} ${listaNombresPegada.length === 1 ? 'nombre' : 'nombres'}.`
                              : 'Mientras la lista esté vacía, la hoja saldrá con la línea de nombre en blanco.'}
                          </p>
                        </div>
                      )}
                      {modoNombre === 'grupo' && (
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
                                    ? `Saldrán ${paginasImpresion.length} ${paginasImpresion.length === 1 ? 'hoja' : 'hojas'} para ${ninos.length} niños.`
                                    : 'Este grupo todavía no tiene niños activos.'}
                              </p>
                            </>
                          )}
                        </div>
                      )}
                    </div>

                    <CasillaFicha
                      id="opt-tinta"
                      etiqueta="Ahorrar tinta (blanco y negro)"
                      detalle="Viene marcado para que la hoja salga nítida en cualquier impresora o fotocopia."
                      marcado={opciones.ahorrarTinta}
                      alCambiar={(v) => cambiarOpcion('ahorrarTinta', v)}
                    />
                    <CasillaFicha
                      id="opt-autoeval"
                      etiqueta="Franja de autoevaluación (caritas)"
                      detalle="Agrega tres caritas al pie para que el niño marque cómo le fue."
                      marcado={opciones.conAutoevaluacion}
                      alCambiar={(v) => cambiarOpcion('conAutoevaluacion', v)}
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

                    <div className="fichas-calibracion">
                      <Boton
                        variante="secundario"
                        icono="descargar"
                        ancho
                        onClick={() => void bajarCalibracion()}
                        disabled={descargandoCalibracion}
                      >
                        {descargandoCalibracion ? 'Armando calibración…' : 'Hoja de calibración (PDF)'}
                      </Boton>
                      <p className="meta">
                        Descarga 2 páginas (Carta 1/hoja y Media carta 2/hoja) con reglas en centímetros para comprobar márgenes y tamaños en su impresora.
                      </p>
                    </div>
                  </Panel>
                  </>
                  )}
                  </div>

                  {/* Acciones rápidas también al final de opciones en celular */}
                  <div className="fichas-acciones-movil">
                    <Boton variante="primario" icono="imprimir" ancho onClick={() => void imprimir()} disabled={!listoParaExportar || preparandoImpresion}>
                      {preparandoImpresion ? 'Preparando…' : 'Imprimir'}
                    </Boton>
                    <Boton variante="secundario" icono="descargar" ancho onClick={() => void bajarPdf()} disabled={!listoParaExportar || descargandoPdf}>
                      {descargandoPdf ? 'Preparando PDF…' : 'Descargar PDF'}
                    </Boton>
                    <Boton variante="secundario" icono="azar" ancho onClick={otraIgual} disabled={!listoParaExportar}>
                      {etiquetaOtraIgual}
                    </Boton>
                    {familia === 'hoja' && (
                      <Boton variante="secundario" icono="descargar" ancho onClick={() => void bajarKit()} disabled={!ficha || !contexto || armandoKit}>
                        {armandoKit ? 'Armando kit…' : 'Kit de la semana (PDF)'}
                      </Boton>
                    )}
                  </div>
                </div>

                {/* Columna de vista previa en vivo (widget principal) */}
                <section
                  className={`widget fichas-previa fichas-previa-widget${pestanaMovil === 'opciones' ? ' fichas-oculto-movil' : ''}`}
                  data-materia={matClave}
                  aria-label={
                    familia === 'guia'
                      ? 'Vista previa de la guía'
                      : familia === 'evaluacion'
                        ? 'Vista previa de la evaluación'
                        : 'Vista previa de la ficha'
                  }
                >
                  <div className="fichas-barra-acciones">
                    <Boton variante="primario" icono="imprimir" onClick={() => void imprimir()} disabled={!listoParaExportar || preparandoImpresion}>
                      {preparandoImpresion ? 'Preparando…' : 'Imprimir'}
                    </Boton>
                    <Boton variante="secundario" icono="descargar" onClick={() => void bajarPdf()} disabled={!listoParaExportar || descargandoPdf}>
                      {descargandoPdf ? 'Preparando PDF…' : 'Descargar PDF'}
                    </Boton>
                    <Boton variante="secundario" icono="azar" onClick={otraIgual} disabled={!listoParaExportar}>
                      {etiquetaOtraIgual}
                    </Boton>
                    {familia === 'hoja' && (
                      <Boton variante="secundario" icono="descargar" onClick={() => void bajarKit()} disabled={!ficha || !contexto || armandoKit}>
                        {armandoKit ? 'Armando kit…' : 'Kit de la semana (PDF)'}
                      </Boton>
                    )}
                  </div>

                  {familia === 'hoja' && !compatFormato.compatible && compatFormato.motivo && (
                    <div className="mensaje" role="status">
                      <span>{compatFormato.motivo} </span>
                      <Boton
                        variante="texto"
                        onClick={() =>
                          setOpciones((prev) => ({
                            ...prev,
                            orientacion: 'horizontal',
                            hojasPorPagina: 2,
                          }))
                        }
                      >
                        Pasar a 2 por hoja horizontal
                      </Boton>
                    </div>
                  )}

                  {aviso && (
                    <p className="mensaje mensaje--ok" role="status">
                      {aviso}
                    </p>
                  )}

                  {nombresMultiples && (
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
                        {familia === 'guia' ? 'Guía' : familia === 'evaluacion' ? 'Evaluación' : 'Hoja'}{' '}
                        {indicePreviaNino + 1} de {apodosActivos.length} · {apodoPrevia}
                        {familia === 'evaluacion' && evaluacion?.versionesAB && copiaEvalPrevia
                          ? ` (Ver. ${copiaEvalPrevia.version.version})`
                          : ''}
                      </span>
                      <Boton
                        variante="texto"
                        icono="siguiente"
                        disabled={indicePreviaNino >= apodosActivos.length - 1}
                        onClick={() => setIndicePreviaNino((i) => Math.min(apodosActivos.length - 1, i + 1))}
                      >
                        Siguiente
                      </Boton>
                    </div>
                  )}

                  {familia === 'evaluacion' ? (
                    evaluacion && opcionesEval ? (
                      <VistaEvaluacion
                        evaluacion={evaluacion}
                        apodo={apodoPrevia}
                        papel={opcionesEval.papel}
                        encabezado={encabezado}
                        vistaActiva={vistaEval}
                        alCambiarVista={setVistaEval}
                        paginaActiva={paginaEval}
                        alCambiarPagina={setPaginaEval}
                      />
                    ) : (
                      <p className="sec">Preparando la vista previa de la evaluación…</p>
                    )
                  ) : familia === 'guia' ? (
                    guia && opcionesGuia ? (
                      <VistaGuia
                        guia={guia}
                        apodo={apodoPrevia}
                        papel={opcionesGuia.papel}
                        encabezado={encabezado}
                        paginaActiva={paginaGuia}
                        alCambiarPagina={setPaginaGuia}
                      />
                    ) : (
                      <p className="sec">Preparando la vista previa de la guía…</p>
                    )
                  ) : ficha ? (
                    <VistaHoja ficha={ficha} apodo={apodoPrevia} formato={formato} encabezado={encabezado} />
                  ) : (
                    <p className="sec">Preparando la vista previa de la hoja…</p>
                  )}
                </section>
              </div>
              </>
            );
          }}
        </Cargado>
      </div>

      {/* Área solo para imprimir: cada hoja del papel elegido, tal como se ve en la vista previa */}
      {hojasImpresion && (() => {
        const geomPrint = geometriaHoja(formatoImpresion ?? formato);
        return (
          <div className="ficha-impresion" aria-hidden="true">
            <style>{`@page { size: ${geomPrint.ptAncho}pt ${geomPrint.ptAlto}pt; margin: 0; }`}</style>
            {hojasImpresion.map((url, idx) => (
              <img
                key={idx}
                className="ficha-impresion__hoja"
                src={url}
                alt=""
                style={{ width: `${geomPrint.ptAncho}pt`, height: `${geomPrint.ptAlto}pt` }}
              />
            ))}
          </div>
        );
      })()}
    </div>
  );
}
