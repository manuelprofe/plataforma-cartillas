// Componentes base de los modos de adultos (esqueleto §8, tanda 1): barra, pestañas, panel,
// fila, botón, hueco, farol y cortina. Sin datos: cada pantalla les pasa lo que muestra.
import { createContext, useContext, type MouseEvent, type ReactNode } from 'react';
import '@fontsource/outfit/latin-400.css';
import '@fontsource/outfit/latin-500.css';
import '@fontsource/outfit/latin-600.css';
import '@fontsource/outfit/latin-700.css';
import '@fontsource/outfit/latin-800.css';
import '../letras/didact.css';
import './base.css';
import './apariencia.css';
import { useApariencia } from './apariencia';
import { BotonNoche } from './Colores';
import { navegar } from '../navegacion';
import { Icono, type NombreIcono } from './Icono';
import { dibujo, NOMBRE, type Personaje } from '../marca';
import { ilustracionTarjeta } from './tarjetas';

/** Enlace real (se puede abrir en otra pestaña) que navega sin recargar dentro del mismo modo. */
export function Enlace({ ruta, className, children, actual, zona, materia, nombre }: { /** Lo que lee el lector de pantalla cuando el enlace es solo un ícono. */ nombre?: string; ruta: string; className?: string; children: ReactNode; actual?: boolean; zona?: string; materia?: ClaveMateria }) {
  const alTocar = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navegar(ruta);
  };
  return (
    <a href={ruta} className={className} onClick={alTocar} aria-current={actual ? 'page' : undefined} data-zona={zona} data-materia={materia} aria-label={nombre}>
      {children}
    </a>
  );
}

export interface Seccion {
  ruta: string;
  etiqueta: string;
  icono: NombreIcono;
  /** Solo en las pestañas del celular o solo en la barra lateral del computador. */
  solo?: 'celular' | 'computador';
  /** Otras rutas activas que marcan esta pestaña (p. ej. "Más" en el celular). */
  activaEn?: string[];
  /** Identificador de color de zona (hoy, grupo, cartillas, mas). */
  zona?: string;
}

/** Barra superior de 56 px: nombre de la plataforma y, a la derecha, el estado de guardado y acciones. */
export function Barra({ inicio, antesEstado, estado, bien, fin }: { inicio: string; antesEstado?: ReactNode; estado?: ReactNode; /** Nada por subir: en el celular del docente no hace falta decirlo. */ bien?: boolean; fin?: ReactNode }) {
  return (
    <header className="barra">
      <Enlace ruta={inicio} className="barra__marca">
        <img src={dibujo('goma-saludar')} alt="" width="26" height="33" />
        {NOMBRE}
      </Enlace>
      {antesEstado && <div className="barra__antes-estado">{antesEstado}</div>}
      {estado && (
        <p className={bien ? 'barra__estado barra__estado--bien' : 'barra__estado'} role="status">
          {estado}
        </p>
      )}
      <div className="barra__fin">
        <BotonNoche />
        {fin}
      </div>
    </header>
  );
}

/** Secciones del modo: pestañas abajo en celular, barra lateral de 256 px en computador. */
export function Pestanas({ secciones, activa, nombre }: { secciones: Seccion[]; activa: string; nombre: string }) {
  // En computador la sección abierta puede tener su propio renglón: entonces solo se marca ese.
  const propio = matchMedia('(min-width: 1024px)').matches && secciones.some((s) => s.ruta === activa);
  return (
    <nav className="pestanas" aria-label={nombre}>
      {secciones.map((s) => (
        <Enlace key={s.ruta} ruta={s.ruta} zona={s.zona} className={`pestanas__item${s.solo ? ` pestanas__item--${s.solo}` : ''}`} actual={s.ruta === activa || (!propio && Boolean(s.activaEn?.includes(activa)))}>
          <Icono nombre={s.icono} />
          {s.etiqueta}
        </Enlace>
      ))}
    </nav>
  );
}

/** Cascarón de una pantalla de adultos: barra, pestañas, un aviso opcional y el contenido. */
export function Cascaron(props: { inicio: string; antesEstado?: ReactNode; estado?: ReactNode; bien?: boolean; fin?: ReactNode; aviso?: ReactNode; secciones: Seccion[]; activa: string; nombre: string; zona?: string; /** Pantalla de inicio con sus propios cuadros: en el celular no repite la barra de abajo. */ esInicio?: boolean; children: ReactNode }) {
  useApariencia();
  return (
    <div className="cascaron" data-zona={props.zona} data-inicio={props.esInicio || undefined}>
      <Barra inicio={props.inicio} antesEstado={props.antesEstado} estado={props.estado} bien={props.bien} fin={props.fin} />
      <Pestanas secciones={props.secciones} activa={props.activa} nombre={props.nombre} />
      <main className="contenido">
        {props.aviso}
        {props.children}
      </main>
    </div>
  );
}

/** Título de la página, con una línea de apoyo, ilustración opcional y, si hace falta, enlace para volver. */
/** Aviso que va debajo del encabezado de la pantalla (p. ej., grupo archivado). */
export const AvisoEncabezado = createContext<ReactNode>(null);

export function Encabezado({ titulo, meta, volver, ilustracion }: { titulo: string; meta?: ReactNode; volver?: { ruta: string; etiqueta: string }; ilustracion?: string }) {
  const arte = ilustracionTarjeta(ilustracion);
  const aviso = useContext(AvisoEncabezado);
  return (
    <>
    <div className="encabezado">
      {volver && (
        <Enlace ruta={volver.ruta} className="boton boton--texto encabezado__volver">
          <Icono nombre="volver" />
          {volver.etiqueta}
        </Enlace>
      )}
      <div className={arte ? 'encabezado__margen encabezado__margen--con-arte' : 'encabezado__margen'}>
        {arte && <img className="encabezado__arte no-imprimir" src={arte} alt="" width={68} height={68} loading="lazy" decoding="async" />}
        <div className="encabezado__texto">
          <h1>{titulo}</h1>
          {meta && <p className="meta">{meta}</p>}
        </div>
      </div>
    </div>
    {aviso}
    </>
  );
}

/** Ilustración 3D de public/tarjetas/, miniatura propia o ícono Phosphor dos tonos (sin 404). */
export function ArteTarjeta({ ilustracion, miniatura, icono = 'documento', tam = 96 }: { ilustracion?: string | null; miniatura?: string | null; icono?: NombreIcono; tam?: number }) {
  const src = miniatura || ilustracionTarjeta(ilustracion);
  if (src) {
    return (
      <span className="tarjeta-nav__arte" aria-hidden="true">
        <img src={src} alt="" width={tam} height={tam} loading="lazy" decoding="async" />
      </span>
    );
  }
  return (
    <span className="tarjeta-nav__arte tarjeta-nav__arte--icono" aria-hidden="true">
      <Icono nombre={icono} tam={36} />
    </span>
  );
}

/** Cuadrícula de tarjetas: 2 columnas en celular (o 1 si se indica) y 3 a 4 en computador. */
export function RejillaTarjetas({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className ? `tarjetas-rejilla ${className}` : 'tarjetas-rejilla'}>{children}</div>;
}

/** Tarjeta táctil (>= 56 px) con ilustración 3D / ícono grande, título corto, descripción y estado. */
export function TarjetaNav({
  ruta,
  href,
  alTocar,
  ilustracion,
  miniatura,
  icono,
  etiqueta,
  titulo,
  cifra,
  detalle,
  tenue,
  className,
}: {
  ruta?: string;
  href?: string;
  alTocar?: () => void;
  ilustracion?: string | null;
  miniatura?: string | null;
  icono?: NombreIcono;
  etiqueta?: ReactNode;
  titulo: ReactNode;
  cifra?: ReactNode;
  detalle?: ReactNode;
  tenue?: boolean;
  className?: string;
}) {
  const clase = ['tarjeta-nav', tenue ? 'tarjeta-nav--tenue' : '', className ?? ''].filter(Boolean).join(' ');
  const dentro = (
    <>
      {etiqueta && <span className="tarjeta-nav__etiqueta">{etiqueta}</span>}
      <ArteTarjeta ilustracion={ilustracion} miniatura={miniatura} icono={icono} />
      <span className="tarjeta-nav__cuerpo">
        <span className="tarjeta-nav__titulo">{titulo}</span>
        {detalle && <span className="tarjeta-nav__detalle">{detalle}</span>}
        {cifra && <span className="tarjeta-nav__cifra">{cifra}</span>}
      </span>
    </>
  );
  if (alTocar) {
    return (
      <button type="button" className={clase} onClick={alTocar}>
        {dentro}
      </button>
    );
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener" className={clase}>
        {dentro}
      </a>
    );
  }
  if (ruta) {
    return (
      <Enlace ruta={ruta} className={clase}>
        {dentro}
      </Enlace>
    );
  }
  return <div className={clase}>{dentro}</div>;
}

/** Grupo de tarjetas con su título de sección. */
export function SeccionTarjetas({ titulo, meta, fin, children }: { titulo: string; meta?: ReactNode; fin?: ReactNode; children: ReactNode }) {
  return (
    <section className="seccion-tarjetas">
      <div className="seccion-tarjetas__cabeza">
        <div>
          <h2>{titulo}</h2>
          {meta && <p className="meta">{meta}</p>}
        </div>
        {fin && <div className="fila__fin">{fin}</div>}
      </div>
      <RejillaTarjetas>{children}</RejillaTarjetas>
    </section>
  );
}

export function Panel({ titulo, fin, filas, children }: { titulo?: string; fin?: ReactNode; filas?: boolean; children: ReactNode }) {
  return (
    <section className="panel">
      {titulo && (
        <div className="panel__cabeza">
          <h2 className="h3">
            {titulo}
          </h2>
          {fin && <div className="fila__fin">{fin}</div>}
        </div>
      )}
      <div className={filas ? 'panel__cuerpo panel__cuerpo--filas' : 'panel__cuerpo'}>{children}</div>
    </section>
  );
}

/** Fila de 56 px. Con `ruta` es un enlace con flecha; con `alTocar`, un botón; sin ninguno, solo muestra. */
/** `personaje` pone un dibujo pequeño en lugar del ícono (la materia de una cartilla). */
export function Fila({ ruta, alTocar, icono, personaje, titulo, detalle, fin, tenue }: { ruta?: string; alTocar?: () => void; icono?: NombreIcono; personaje?: Personaje; titulo: ReactNode; detalle?: ReactNode; fin?: ReactNode; tenue?: boolean }) {
  const dentro = (
    <>
      {personaje ? <img className="fila__personaje" src={dibujo(personaje)} alt="" width="32" height="32" /> : icono && <Icono nombre={icono} />}
      <span className="fila__texto">
        <span>{titulo}</span>
        {detalle && <span className="meta">{detalle}</span>}
      </span>
      {(fin || ruta) && (
        <span className="fila__fin">
          {fin}
          {ruta && <Icono nombre="siguiente" />}
        </span>
      )}
    </>
  );
  if (alTocar)
    return (
      <button type="button" className={tenue ? 'fila fila--tenue' : 'fila'} onClick={alTocar}>
        {dentro}
      </button>
    );
  return ruta ? (
    <Enlace ruta={ruta} className={tenue ? 'fila fila--tenue' : 'fila'}>
      {dentro}
    </Enlace>
  ) : (
    <div className={tenue ? 'fila fila--tenue' : 'fila'}>{dentro}</div>
  );
}

type Variante = 'primario' | 'secundario' | 'texto';

/** Botón de 48 px o más. Con `ruta` es un enlace con forma de botón. */
export function Boton(props: { variante?: Variante; ancho?: boolean; icono?: NombreIcono; ruta?: string; onClick?: () => void; disabled?: boolean; tipo?: 'button' | 'submit'; children: ReactNode }) {
  const clase = ['boton', `boton--${props.variante ?? 'secundario'}`, props.ancho ? 'boton--ancho' : ''].filter(Boolean).join(' ');
  const dentro = (
    <>
      {props.icono && <Icono nombre={props.icono} />}
      {props.children}
    </>
  );
  if (props.ruta)
    return (
      <Enlace ruta={props.ruta} className={clase}>
        {dentro}
      </Enlace>
    );
  return (
    <button type={props.tipo ?? 'button'} className={clase} onClick={props.onClick} disabled={props.disabled}>
      {dentro}
    </button>
  );
}

/**
 * Hueco: el lugar fijo donde luego cae una guía, un planeador o una ficha. Recuadro punteado
 * con "Aquí irá …", qué traerá y, si se da, una acción. No se imprime.
 */
export function Hueco({ titulo, texto, trae, children }: { titulo: string; texto?: ReactNode; trae?: string[]; children?: ReactNode }) {
  return (
    <div className="hueco" data-hueco="">
      <p className="hueco__titulo">{titulo}</p>
      {texto && <p>{texto}</p>}
      {trae && trae.length > 0 && (
        <ul>
          {trae.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
      {children}
    </div>
  );
}

/** Texto de un estado vacío con su acción (esqueleto §2.2). */
/** Vacío con acción. Goma señala qué hacer; `personaje={null}` lo quita (pantallas muy chicas). */
export function Vacio({ titulo, texto, children, personaje = 'goma-senalar' }: { titulo?: string; texto: ReactNode; children?: ReactNode; personaje?: Personaje | null }) {
  return (
    <div className={personaje ? 'vacio vacio--con-dibujo' : 'vacio'}>
      {personaje && <img className="vacio__dibujo" src={dibujo(personaje)} alt="" width="72" height="82" loading="lazy" />}
      <div className="vacio__texto">
        {titulo && <h2 className="h3">{titulo}</h2>}
        <p className="sec">{texto}</p>
        {children}
      </div>
    </div>
  );
}

export type EstadoFarol = 'apagado' | 'medio' | 'encendido';
const NOMBRE_FAROL: Record<EstadoFarol, string> = { apagado: 'por hacer', medio: 'en curso', encendido: 'hecho' };

/** La firma visual: el estado de un tema o una clase. Solo para eso. */
export function Farol({ estado, de }: { estado: EstadoFarol; de: string }) {
  return <span className={`farol farol--${estado}`} role="img" aria-label={`${de}: ${NOMBRE_FAROL[estado]}`} />;
}

/**
 * Cortina de privacidad: tapa una pantalla con apodos si la del aparato puede estar en el telón.
 * El contenido de detrás no se pinta mientras la cortina está (lo decide quien la usa).
 */
export function Cortina({ motivo, onMostrar, onInicio, onTermine }: { motivo: string; onMostrar: () => void; onInicio: () => void; onTermine: () => void }) {
  return (
    <div className="cortina-a" role="dialog" aria-modal="true" aria-labelledby="cortina-titulo">
      <div className="cortina-a__caja">
        <Icono nombre="ojoTachado" />
        <h2 id="cortina-titulo">¿Su pantalla se ve en el telón?</h2>
        <p className="sec">Esta sección muestra los apodos de los niños, por eso: {motivo}</p>
        <Boton variante="primario" ancho onClick={onMostrar}>
          Mostrar la lista aquí
        </Boton>
        <Boton ancho onClick={onInicio}>
          Volver al inicio
        </Boton>
        <Boton variante="texto" ancho onClick={onTermine}>
          Ya terminé la clase
        </Boton>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Sistema de tablero de widgets y materias

export type ClaveMateria = 'matematicas' | 'espanol' | 'ingles' | 'artistica';

export const MATERIAS_INFO: Record<ClaveMateria, { nombre: string; icono: NombreIcono }> = {
  matematicas: { nombre: 'Matemáticas', icono: 'uso' },
  espanol: { nombre: 'Español', icono: 'materiales' },
  ingles: { nombre: 'Inglés', icono: 'sonido' },
  artistica: { nombre: 'Artística', icono: 'estrella' },
};

/** Normaliza un nombre o id de cartilla/materia a una de las 4 claves con color propio. */
export function claveMateria(texto?: string | null): ClaveMateria | undefined {
  if (!texto) return undefined;
  const s = texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  if (s.includes('mate')) return 'matematicas';
  if (s.includes('espa') || s.includes('lengua')) return 'espanol';
  if (s.includes('ingl')) return 'ingles';
  if (s.includes('arti') || s.includes('arte')) return 'artistica';
  return undefined;
}

/** Etiqueta pequeña con el color tokenizado de la materia. */
export function EtiquetaMateria({ materia, texto }: { materia?: ClaveMateria; texto?: string }) {
  const clave = materia ?? claveMateria(texto);
  const nombre = texto ?? (clave ? MATERIAS_INFO[clave].nombre : 'Clase');
  return (
    <span className="etiqueta-materia" data-materia={clave}>
      {nombre}
    </span>
  );
}

/** Tablero en cuadrícula: 6 columnas en PC (>=1280px), 4 en tablet (>=720px) y 1 en celular. */
export function TableroWidgets({ children, className, label }: { children: ReactNode; className?: string; label?: string }) {
  return (
    <div className={className ? `tablero-widgets ${className}` : 'tablero-widgets'} aria-label={label}>
      {children}
    </div>
  );
}

export type ColumnasWidget = 2 | 3 | 4 | 6;

/** Widget del tablero docente: fondo claro, borde fino, radio 12 px, ícono/imagen grande, título corto y un dato o línea. */
export function Widget({
  cols = 2,
  filas,
  materia,
  suave,
  icono,
  imagen,
  ilustracion,
  arteGrande,
  titulo,
  dato,
  linea,
  etiqueta,
  pie,
  alTocar,
  ruta,
  className,
  children,
}: {
  cols?: ColumnasWidget;
  filas?: 2;
  materia?: ClaveMateria;
  suave?: boolean;
  icono?: NombreIcono;
  imagen?: string | null;
  ilustracion?: string | null;
  arteGrande?: boolean;
  titulo?: ReactNode;
  dato?: ReactNode;
  linea?: ReactNode;
  etiqueta?: ReactNode;
  pie?: ReactNode;
  alTocar?: () => void;
  ruta?: string;
  className?: string;
  children?: ReactNode;
}) {
  const src = imagen || ilustracionTarjeta(ilustracion ?? undefined);
  const interactivo = Boolean(alTocar || ruta);
  const clase = [
    'widget',
    `widget--c${cols}`,
    filas === 2 ? 'widget--f2' : '',
    interactivo ? 'widget--interactivo' : '',
    suave ? 'widget--suave' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const cuerpo = (
    <>
      {(src || icono || titulo || etiqueta) && (
        <div className="widget__cabeza">
          {(src || icono) && (
            <span className={arteGrande ? 'widget__arte widget__arte--grande' : 'widget__arte'} aria-hidden="true">
              {src ? (
                <img src={src} alt="" width={arteGrande ? 72 : 56} height={arteGrande ? 72 : 56} loading="lazy" decoding="async" />
              ) : (
                icono && <Icono nombre={icono} tam={arteGrande ? 34 : 28} />
              )}
            </span>
          )}
          <div className="widget__titulos">
            {etiqueta}
            {titulo && <h2 className="widget__titulo">{titulo}</h2>}
          </div>
        </div>
      )}
      {dato !== undefined && <p className="widget__dato">{dato}</p>}
      {linea && <p className="widget__linea">{linea}</p>}
      {children}
      {pie && <div className="widget__pie">{pie}</div>}
    </>
  );

  if (alTocar) {
    return (
      <button type="button" className={clase} data-materia={materia} onClick={alTocar}>
        {cuerpo}
      </button>
    );
  }
  if (ruta) {
    return (
      <Enlace ruta={ruta} className={clase} materia={materia}>
        {cuerpo}
      </Enlace>
    );
  }
  return (
    <section className={clase} data-materia={materia}>
      {cuerpo}
    </section>
  );
}

/** Hoja lateral en computador / modal inferior en celular para abrir el detalle de un widget. */
export function HojaLateral({
  titulo,
  subtitulo,
  ancha,
  alCerrar,
  children,
}: {
  titulo: string;
  subtitulo?: ReactNode;
  ancha?: boolean;
  alCerrar: () => void;
  children: ReactNode;
}) {
  return (
    <div className="hoja-lateral-fondo" onClick={(e) => e.target === e.currentTarget && alCerrar()}>
      <div
        className={ancha ? 'hoja-lateral hoja-lateral--ancha' : 'hoja-lateral'}
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
      >
        <div className="hoja-lateral__cabeza">
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 className="h3">{titulo}</h2>
            {subtitulo && <p className="meta">{subtitulo}</p>}
          </div>
          <button type="button" className="hoja-lateral__cerrar" aria-label="Cerrar" onClick={alCerrar}>
            <Icono nombre="cerrar" tam={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
