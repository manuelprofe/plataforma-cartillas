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
import { cargarPaqueteFichas, resolverContextoTema, type PaqueteCartillaFichas } from './fuentes';
import { generarFicha, LAMINAS_COLOREAR, SILUETAS_PUNTOS, sugerirOpciones, tiposDeMateria } from './generador';
import { capacidadDeHoja, cuerpoDeCelda, geometriaHoja, nombreFormato, PAPELES } from './hoja';
import { descargarKitSemana, descargarPdfFicha, renderizarHojas } from './pdf';
import { VistaHoja } from './VistaHoja';
import { AvisoUtil } from '../../adultos/AvisoUtil';
import { minutosDesdeProyeccion } from '../../proyectando';
import { anotarFichaHecha, claveFicha, datosGrupoFicha, faltanDibujos, fichasRecientes } from './avisosFicha';
import { tomarTemaPendienteFichas } from './ruta';
import type {
  ContextoTema,
  Dificultad,
  EncabezadoInstitucional,
  EstiloPunteado,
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
  ModoNombreNino,
  ModoRelacionar,
  ModoSecuencia,
  OpcionesFicha,
  OperacionMate,
  Orientacion,
  Papel,
  SiluetaPuntosId,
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
  if (id.includes('trazar') || id.includes('letra') || id.includes('lectura') || id.includes('escritura')) return 'planear';
  if (id.includes('ingles') || id.includes('vocab')) return 'sonido';
  if (id.includes('relacionar') || id.includes('puntos') || id.includes('unir')) return 'brujula';
  if (id.includes('suma') || id.includes('resta') || id.includes('contar') || id.includes('secuencia') || id.includes('multi')) return 'uso';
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

  const [pestanaMovil, setPestanaMovil] = useState<'opciones' | 'previa'>('opciones');
  const [pasoActivo, setPasoActivo] = useState<1 | 2 | 3>(1);
  const [tipoEnFoco, setTipoEnFoco] = useState<TipoFichaId | null>(null);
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
          hojasPorPagina: prev.hojasPorPagina,
          papel: prev.papel,
          orientacion: prev.orientacion,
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
          hojasPorPagina: prev.hojasPorPagina,
          papel: prev.papel,
          orientacion: prev.orientacion,
          ahorrarTinta: prev.ahorrarTinta,
          conRespuestas: prev.conRespuestas,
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
  const celdaHoja = useMemo(() => geometriaHoja(formato).celdas[0], [formato]);
  const capacidad = useMemo(
    () =>
      capacidadDeHoja(tipo, celdaHoja, {
        // Igual que el generador: los dibujos solo se usan hasta el 10 y con operaciones en horizontal.
        conDibujos: opciones.conDibujos && opciones.rangoMax <= 10 && opciones.formatoOperacion === 'horizontal',
        formatoOperacion: opciones.formatoOperacion,
        modoSecuencia: opciones.modoSecuencia,
      }),
    [tipo, celdaHoja, opciones.conDibujos, opciones.rangoMax, opciones.formatoOperacion, opciones.modoSecuencia],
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

  const otraIgual = () => {
    setOpciones((prev) => ({ ...prev, semilla: prev.semilla + 1 }));
    setAviso('Listo: se generaron ejercicios nuevos manteniendo sus opciones.');
  };

  const [hojasImpresion, setHojasImpresion] = useState<string[] | null>(null);

  useEffect(() => {
    const limpiar = () => setHojasImpresion(null);
    window.addEventListener('afterprint', limpiar);
    return () => window.removeEventListener('afterprint', limpiar);
  }, []);

  // Imprime exactamente lo que se ve en la vista previa: cada hoja se dibuja y va como imagen a su papel.
  const imprimir = async () => {
    if (!ficha) return;
    setAviso('');
    setPreparandoImpresion(true);
    try {
      const hojas = await renderizarHojas(ficha, apodosParaImprimir, formato, encabezado);
      if (fichaApoyo) hojas.push(...(await renderizarHojas(fichaApoyo, [undefined], formato, encabezado)));
      setHojasImpresion(hojas.map((h) => h.toDataURL('image/jpeg', 0.92)));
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
    contexto?.materia === 'Matemáticas' ? 'Otra igual con números nuevos' : 'Otra igual con ejercicios nuevos';

  const nombresMultiples = !opciones.conRespuestas && apodosParaImprimir.length > 1;
  const apodoPrevia = nombresMultiples
    ? apodosParaImprimir[Math.min(indicePreviaNino, apodosParaImprimir.length - 1)]
    : apodosParaImprimir[0];

  return (
    <div className="fichas-pantalla">
      <div className="no-imprimir">
        <Encabezado
          titulo="Armar ficha"
          volver={VOLVER}
          ilustracion="planear"
        />

        <nav className="fichas-pasos" aria-label="Pasos para armar una ficha">
          {(
            [
              { n: 1, label: 'Tema', id: 'ficha-paso-1' },
              { n: 2, label: 'Tipo', id: 'ficha-paso-2' },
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
            const tiposDisponibles = tiposDeMateria(materiaActual);
            const periodos = porPeriodo(pensum);
            const tipoMostrado = tiposDisponibles.find((t) => t.id === (tipoEnFoco ?? tipo)) ?? tiposDisponibles[0];

            return (
              <>
              {avisoFicha}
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
                  </Panel>
                  </div>

                  <div id="ficha-paso-3" onFocus={() => setPasoActivo(3)} onClick={() => setPasoActivo(3)}>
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
                            maxLength={12}
                            className="fichas-input"
                            value={opciones.textoPunteado}
                            placeholder="Ej. a e i o u"
                            onChange={(e) => cambiarOpcion('textoPunteado', e.target.value.slice(0, 12))}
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
                    {tipo !== 'colorear' && (
                      <CasillaFicha
                        id="opt-respuestas"
                        etiqueta="Hoja de respuestas"
                        detalle="Muestra las soluciones para el docente en la misma ficha."
                        marcado={opciones.conRespuestas}
                        alCambiar={(v) => cambiarOpcion('conRespuestas', v)}
                      />
                    )}
                  </Panel>
                  </div>

                  {/* Acciones rápidas también al final de opciones en celular */}
                  <div className="fichas-acciones-movil">
                    <Boton variante="primario" icono="imprimir" ancho onClick={() => void imprimir()} disabled={!ficha || preparandoImpresion}>
                      {preparandoImpresion ? 'Preparando…' : 'Imprimir'}
                    </Boton>
                    <Boton variante="secundario" icono="descargar" ancho onClick={() => void bajarPdf()} disabled={!ficha || descargandoPdf}>
                      {descargandoPdf ? 'Preparando PDF…' : 'Descargar PDF'}
                    </Boton>
                    <Boton variante="secundario" icono="azar" ancho onClick={otraIgual} disabled={!ficha}>
                      {etiquetaOtraIgual}
                    </Boton>
                    <Boton variante="secundario" icono="descargar" ancho onClick={() => void bajarKit()} disabled={!ficha || !contexto || armandoKit}>
                      {armandoKit ? 'Armando kit…' : 'Kit de la semana (PDF)'}
                    </Boton>
                  </div>
                </div>

                {/* Columna de vista previa en vivo (widget principal) */}
                <section
                  className={`widget fichas-previa fichas-previa-widget${pestanaMovil === 'opciones' ? ' fichas-oculto-movil' : ''}`}
                  data-materia={matClave}
                  aria-label="Vista previa de la ficha"
                >
                  <div className="fichas-barra-acciones">
                    <Boton variante="primario" icono="imprimir" onClick={() => void imprimir()} disabled={!ficha || preparandoImpresion}>
                      {preparandoImpresion ? 'Preparando…' : 'Imprimir'}
                    </Boton>
                    <Boton variante="secundario" icono="descargar" onClick={() => void bajarPdf()} disabled={!ficha || descargandoPdf}>
                      {descargandoPdf ? 'Preparando PDF…' : 'Descargar PDF'}
                    </Boton>
                    <Boton variante="secundario" icono="azar" onClick={otraIgual} disabled={!ficha}>
                      {etiquetaOtraIgual}
                    </Boton>
                    <Boton variante="secundario" icono="descargar" onClick={() => void bajarKit()} disabled={!ficha || !contexto || armandoKit}>
                      {armandoKit ? 'Armando kit…' : 'Kit de la semana (PDF)'}
                    </Boton>
                  </div>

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
                        Hoja {indicePreviaNino + 1} de {apodosParaImprimir.length} · {apodoPrevia}
                      </span>
                      <Boton
                        variante="texto"
                        icono="siguiente"
                        disabled={indicePreviaNino >= apodosParaImprimir.length - 1}
                        onClick={() => setIndicePreviaNino((i) => Math.min(apodosParaImprimir.length - 1, i + 1))}
                      >
                        Siguiente
                      </Boton>
                    </div>
                  )}

                  {ficha ? (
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
      {hojasImpresion && (
        <div className="ficha-impresion" aria-hidden="true">
          <style>{`@page { size: ${geometriaHoja(formato).ptAncho}pt ${geometriaHoja(formato).ptAlto}pt; margin: 0; }`}</style>
          {hojasImpresion.map((url, idx) => (
            <img
              key={idx}
              className="ficha-impresion__hoja"
              src={url}
              alt=""
              style={{ width: `${geometriaHoja(formato).ptAncho}pt`, height: `${geometriaHoja(formato).ptAlto}pt` }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
