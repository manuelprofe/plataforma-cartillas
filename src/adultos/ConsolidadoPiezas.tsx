// Piezas del consolidado de notas: nota con nivel, casilla táctil, barra por niveles,
// paneles laterales con manejo de teclado/foco y hoja limpia para imprimir.
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Boton, HojaLateral } from './base';
import { textoAccion } from './comun';
import type { IdentidadColegio, Nino } from './docente';
import { fechaCorta } from './docenteComun';
import {
  desempenoDe,
  rangosDeEscala,
  TEXTOS_ESCALA,
  type EscalaDesempeno,
  type NivelDesempeno,
} from './escala';
import {
  formatearNota,
  guardarNotasPeriodo,
  parsearNota,
  type FilaNotaPeriodo,
} from './registro';
import type { AsistenciaNino, BajaDeNivel } from './consolidado';
import {
  armarParrafoDimension,
  type DimensionTransicion,
  type EntradaDimension,
} from './tablero/dimensiones';

const CHIPS_NOTA = ['3,0', '3,5', '4,0', '4,5', '5,0'] as const;

const CORTOS_MATERIA: Record<string, string> = {
  'Ciencias naturales': 'Naturales',
  'Ciencias sociales': 'Sociales',
  'Educación artística': 'Artística',
  'Tecnología e informática': 'Tecnología',
  'Ética y valores': 'Ética',
  'Educación física': 'Ed. física',
};

/** Versión corta del nombre de una materia para rejillas de celular. */
export function nombreCortoMateria(materia: string): string {
  return CORTOS_MATERIA[materia] ?? (materia.length > 13 ? `${materia.slice(0, 12)}…` : materia);
}

/** Frase suave cuando un niño bajó de nivel y además faltó mucho en el periodo. */
export function textoBajaYAsistencia(bajas: readonly BajaDeNivel[], asist: AsistenciaNino): string {
  const primera = bajas[0];
  const extra = bajas.length > 1 ? ` y ${bajas.length - 1} más` : '';
  const dias = asist.dias.length;
  return `Bajó de ${primera.desde.etiqueta} a ${primera.hasta.etiqueta} en ${primera.materia}${extra} y faltó ${dias} ${dias === 1 ? 'día' : 'días'}`;
}

// ---------------------------------------------------------------- Nota y nivel

/** Nota formateada con coma junto a su etiqueta de nivel de desempeño. */
export function NotaConNivel({
  valor,
  escala,
  grande = false,
}: {
  valor: number;
  escala: EscalaDesempeno;
  grande?: boolean;
}) {
  const des = desempenoDe(valor, escala);
  return (
    <>
      <span className={grande ? 'cons-nota-grande' : 'cons-casilla__valor'}>
        {formatearNota(valor, ',')}
      </span>
      {des && (
        <span className={`nota-desempeno nota-desempeno--${des.nivel}`}>{des.etiqueta}</span>
      )}
    </>
  );
}

/** Casilla táctil (>= 48 px) con la nota y su nivel debajo, o «Sin nota» si está vacía. */
export function CasillaNota({
  nota,
  escala,
  apodo,
  materia,
  periodo,
  etiquetaArriba,
  activa = false,
  alTocar,
}: {
  nota?: FilaNotaPeriodo;
  escala: EscalaDesempeno;
  apodo: string;
  materia: string;
  periodo: number;
  etiquetaArriba?: string;
  activa?: boolean;
  alTocar: () => void;
}) {
  const des = nota ? desempenoDe(nota.valor, escala) : null;
  const etiqueta = nota
    ? `Nota de ${apodo} en ${materia}, periodo ${periodo}: ${formatearNota(nota.valor, ',')}${des ? `, ${des.etiqueta}` : ''}`
    : `Nota de ${apodo} en ${materia}, periodo ${periodo}: sin nota`;
  const clase = [
    'cons-casilla',
    !nota ? 'cons-casilla--vacia' : '',
    activa ? 'cons-casilla--activa' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type="button" className={clase} aria-label={etiqueta} onClick={alTocar}>
      {etiquetaArriba && <span className="cons-casilla__arriba">{etiquetaArriba}</span>}
      {nota ? (
        <NotaConNivel valor={nota.valor} escala={escala} />
      ) : (
        <span className="cons-casilla__falta">Sin nota</span>
      )}
    </button>
  );
}

// ---------------------------------------------------------------- Barra de niveles

const ORDEN_BARRA: { nivel: NivelDesempeno; etiqueta: string }[] = [
  { nivel: 'superior', etiqueta: 'Superior' },
  { nivel: 'alto', etiqueta: 'Alto' },
  { nivel: 'basico', etiqueta: 'Básico' },
  { nivel: 'bajo', etiqueta: 'Bajo' },
];

/** Barra delgada partida por niveles con su resumen textual al lado. */
export function BarraNiveles({ niveles }: { niveles: Record<NivelDesempeno, number> }) {
  const total = niveles.superior + niveles.alto + niveles.basico + niveles.bajo;
  if (total === 0) return null;

  const texto =
    niveles.bajo > 0
      ? `${niveles.bajo} en Bajo`
      : niveles.basico > 0
        ? `${niveles.basico} en Básico`
        : niveles.alto > 0
          ? `${niveles.alto} en Alto`
          : `${niveles.superior} en Superior`;

  const resumenAria = ORDEN_BARRA.filter((x) => niveles[x.nivel] > 0)
    .map((x) => `${niveles[x.nivel]} en ${x.etiqueta}`)
    .join(', ');

  return (
    <div className="cons-niveles">
      <div className="cons-niveles__barra" role="img" aria-label={resumenAria}>
        {ORDEN_BARRA.map(({ nivel }) => {
          const cant = niveles[nivel];
          if (cant === 0) return null;
          return (
            <span
              key={nivel}
              className={`cons-niveles__seg cons-niveles__seg--${nivel}`}
              style={{ width: `${(cant / total) * 100}%` }}
            />
          );
        })}
      </div>
      <span className="cons-niveles__texto">{texto}</span>
    </div>
  );
}

// ---------------------------------------------------------------- Manejo de foco y Escape sin tocar HojaLateral

function PanelConFoco({
  titulo,
  subtitulo,
  alCerrar,
  children,
}: {
  titulo: string;
  subtitulo?: ReactNode;
  alCerrar: () => void;
  children: ReactNode;
}) {
  const cuerpoRef = useRef<HTMLDivElement>(null);
  const alCerrarRef = useRef(alCerrar);
  alCerrarRef.current = alCerrar;

  useEffect(() => {
    // Recuerda el botón que abrió el panel para devolver el foco al cerrarlo.
    const origen = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const panel = cuerpoRef.current?.closest('.hoja-lateral');
    const primero = panel?.querySelector<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), a[href]',
    );
    (primero ?? cuerpoRef.current)?.focus();

    const enTecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        alCerrarRef.current();
      }
    };
    window.addEventListener('keydown', enTecla);
    return () => {
      window.removeEventListener('keydown', enTecla);
      if (origen?.isConnected) {
        window.requestAnimationFrame(() => origen.focus());
      }
    };
  }, []);

  return (
    <HojaLateral titulo={titulo} subtitulo={subtitulo} alCerrar={alCerrar}>
      <div ref={cuerpoRef} tabIndex={-1} className="cons-detalle">
        {children}
      </div>
    </HojaLateral>
  );
}

// ---------------------------------------------------------------- Panel del detalle: nota

export function DetalleNota({
  grupoId,
  nino,
  materia,
  periodo,
  nota,
  escala,
  alGuardar,
  alCerrar,
}: {
  grupoId: string;
  nino: Nino;
  materia: string;
  periodo: number;
  nota?: FilaNotaPeriodo;
  escala: EscalaDesempeno;
  alGuardar: () => void;
  alCerrar: () => void;
}) {
  const [editando, setEditando] = useState(false);
  const [valorTexto, setValorTexto] = useState(() => (nota ? formatearNota(nota.valor, ',') : ''));
  const [observacion, setObservacion] = useState(() => nota?.observacion ?? '');
  const [guardando, setGuardando] = useState(false);
  const [aviso, setAviso] = useState<{ ok: boolean; texto: string } | null>(null);
  const [guardada, setGuardada] = useState<FilaNotaPeriodo | null>(null);

  const actual = guardada ?? nota;
  const desActual = actual ? desempenoDe(actual.valor, escala) : null;
  const desPreview = desempenoDe(valorTexto, escala);

  const abrirEdicion = () => {
    setValorTexto(actual ? formatearNota(actual.valor, ',') : '');
    setObservacion(actual?.observacion ?? '');
    setAviso(null);
    setEditando(true);
  };

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    const num = parsearNota(valorTexto);
    if (num === null) {
      setAviso({ ok: false, texto: 'Escriba una nota de 1,0 a 5,0.' });
      return;
    }
    setGuardando(true);
    setAviso(null);
    try {
      const obsLimpia = observacion.trim();
      const res = await guardarNotasPeriodo(grupoId, periodo, materia, [
        { estudiante: nino.id, valor: num, observacion: obsLimpia },
      ]);
      const cambio =
        !actual ||
        Number(actual.valor) !== Number(num) ||
        (actual.observacion ?? '') !== obsLimpia;
      setGuardada({
        estudiante_id: nino.id,
        periodo,
        materia,
        valor: num,
        observacion: obsLimpia || null,
        publicada: cambio ? false : Boolean(actual?.publicada),
        actualizado_en: new Date().toISOString(),
      });
      setEditando(false);
      setAviso({
        ok: true,
        texto: res.enNube
          ? 'Nota guardada.'
          : 'Guardada aquí; sube sola cuando vuelva la señal.',
      });
      alGuardar();
    } catch (err) {
      setAviso({ ok: false, texto: textoAccion(err) });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <PanelConFoco
      titulo={nino.apodo}
      subtitulo={`${materia} · Periodo ${periodo}`}
      alCerrar={alCerrar}
    >
      {!editando ? (
        <>
          <div className="cons-detalle__cifra">
            {actual ? (
              <>
                <span className="cons-detalle__dato">{formatearNota(actual.valor, ',')}</span>
                {desActual && (
                  <span className={`nota-desempeno nota-desempeno--${desActual.nivel}`}>
                    {desActual.etiqueta}
                  </span>
                )}
              </>
            ) : (
              <p className="cons-sin-notas">Sin nota en este periodo.</p>
            )}
          </div>

          {actual && (
            <div className="cons-detalle__meta">
              <p>{actual.observacion?.trim() || 'Sin observación.'}</p>
              <p className="meta">
                {actual.publicada ? 'La ven las familias' : 'Solo la ve usted'}
                {actual.actualizado_en ? ` · ${fechaCorta(actual.actualizado_en.slice(0, 10))}` : ''}
              </p>
            </div>
          )}

          {aviso && (
            <p
              className={`mensaje ${aviso.ok ? 'mensaje--ok' : 'mensaje--error'}`}
              role={aviso.ok ? 'status' : 'alert'}
            >
              {aviso.texto}
            </p>
          )}

          <div className="acciones">
            <Boton variante="primario" onClick={abrirEdicion}>
              {actual ? 'Corregir' : 'Poner nota'}
            </Boton>
          </div>
        </>
      ) : (
        <form className="cons-detalle__form" onSubmit={(e) => void enviar(e)} noValidate>
          {actual?.publicada && (
            <p className="nota" role="status">
              Las familias dejarán de verla hasta que la publique otra vez.
            </p>
          )}

          <div className="campo">
            <label htmlFor="cons-nota-valor">Nota (1,0 a 5,0)</label>
            <div className="cons-detalle__fila-input">
              <input
                id="cons-nota-valor"
                type="text"
                inputMode="decimal"
                className="cons-detalle__nota-input"
                value={valorTexto}
                onChange={(e) => setValorTexto(e.target.value)}
                autoFocus
              />
              {desPreview && (
                <span className={`nota-desempeno nota-desempeno--${desPreview.nivel}`}>
                  {desPreview.etiqueta}
                </span>
              )}
            </div>
          </div>

          <div className="cons-chips" role="group" aria-label="Notas rápidas">
            {CHIPS_NOTA.map((v) => (
              <button
                key={v}
                type="button"
                className="cons-chip"
                aria-pressed={valorTexto.trim().replace('.', ',') === v}
                onClick={() => setValorTexto(v)}
              >
                {v}
              </button>
            ))}
          </div>

          <div className="campo">
            <label htmlFor="cons-nota-obs">Observación (opcional)</label>
            <textarea
              id="cons-nota-obs"
              rows={3}
              maxLength={180}
              value={observacion}
              onChange={(e) => setObservacion(e.target.value)}
            />
            <span className="meta">{observacion.length} de 180 letras</span>
          </div>

          {aviso && (
            <p
              className={`mensaje ${aviso.ok ? 'mensaje--ok' : 'mensaje--error'}`}
              role={aviso.ok ? 'status' : 'alert'}
            >
              {aviso.texto}
            </p>
          )}

          <div className="acciones">
            <Boton variante="primario" tipo="submit" icono="guardado" disabled={guardando}>
              {guardando ? 'Guardando…' : 'Guardar'}
            </Boton>
            <Boton onClick={() => setEditando(false)} disabled={guardando}>
              Cancelar
            </Boton>
          </div>
        </form>
      )}
    </PanelConFoco>
  );
}

// ---------------------------------------------------------------- Panel del detalle: faltas

export function DetalleFaltas({
  nino,
  periodo,
  asistencia,
  alCerrar,
}: {
  nino: Nino;
  periodo: number;
  asistencia: AsistenciaNino;
  alCerrar: () => void;
}) {
  return (
    <PanelConFoco
      titulo={nino.apodo}
      subtitulo={`Faltas · Periodo ${periodo}`}
      alCerrar={alCerrar}
    >
      <p className="meta">
        {asistencia.ausencias} {asistencia.ausencias === 1 ? 'ausencia' : 'ausencias'} ·{' '}
        {asistencia.excusas} {asistencia.excusas === 1 ? 'excusa' : 'excusas'}
      </p>
      {asistencia.dias.length === 0 ? (
        <p className="sec">Sin ausencias ni excusas en este periodo.</p>
      ) : (
        <ul className="cons-asist-dias">
          {asistencia.dias.map((d) => (
            <li key={`${d.fecha}-${d.estado}`} className="cons-asist-dia">
              <span>{fechaCorta(d.fecha)}</span>
              <span className={d.estado === 'ausente' ? 'reg-insignia reg-insignia--peligro' : 'reg-insignia reg-insignia--aviso'}>
                {d.estado === 'ausente' ? 'Ausencia' : 'Excusa'}
              </span>
            </li>
          ))}
        </ul>
      )}
    </PanelConFoco>
  );
}

// ---------------------------------------------------------------- Panel del detalle: transición

export function DetalleDimension({
  nino,
  dimension,
  entrada,
  rutaInforme,
  alCerrar,
}: {
  nino: Nino;
  dimension: DimensionTransicion;
  entrada?: EntradaDimension;
  rutaInforme: string;
  alCerrar: () => void;
}) {
  const parrafo = armarParrafoDimension(nino.apodo, dimension, entrada);
  return (
    <PanelConFoco titulo={nino.apodo} subtitulo={dimension.nombre} alCerrar={alCerrar}>
      <p className="sec">{parrafo || 'Aún no está descrita en el informe.'}</p>
      <div className="acciones">
        <Boton variante="primario" icono="documento" ruta={rutaInforme}>
          Abrir el informe
        </Boton>
      </div>
    </PanelConFoco>
  );
}

// ---------------------------------------------------------------- Hoja limpia para imprimir

export interface FilaImprimir {
  clave: string;
  celdas: string[];
}

export function HojaImprimir({
  identidad,
  grupoNombre,
  subtitulo,
  docente,
  fecha,
  escala,
  columnas,
  filas,
  pie,
  mostrarEscala = true,
}: {
  identidad: IdentidadColegio | null;
  grupoNombre: string;
  subtitulo: string;
  docente?: string;
  fecha: string;
  escala: EscalaDesempeno;
  columnas: string[];
  filas: FilaImprimir[];
  pie?: string[];
  mostrarEscala?: boolean;
}) {
  const horizontal = columnas.length > 6;
  const izqHasta = columnas[0] === '#' ? 1 : 0;
  const rangos = rangosDeEscala(escala);

  return (
    <section
      className={horizontal ? 'cons-imprimir cons-imprimir--horizontal' : 'cons-imprimir'}
      aria-label="Consolidado de notas para imprimir"
    >
      <div className="cons-imprimir__cabeza">
        <h2>{identidad?.nombre ?? 'Institución educativa'} · Consolidado de notas</h2>
        <p>
          <strong>Grupo:</strong> {grupoNombre} · {subtitulo}
          {docente ? ` · Docente: ${docente}` : ''} · <strong>Fecha:</strong> {fechaCorta(fecha)}
        </p>
      </div>
      <table>
        <thead>
          <tr>
            {columnas.map((c, i) => (
              <th key={`${c}-${i}`} scope="col" className={i <= izqHasta ? 'cons-imprimir__izq' : undefined}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.map((f) => (
            <tr key={f.clave}>
              {f.celdas.map((celda, i) => (
                <td key={i} className={i <= izqHasta ? 'cons-imprimir__izq' : undefined}>
                  {celda}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {pie && (
          <tfoot>
            <tr>
              {pie.map((celda, i) => (
                <td key={i} className={i <= izqHasta ? 'cons-imprimir__izq' : undefined}>
                  {celda}
                </td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
      {mostrarEscala && (
        <p className="cons-imprimir__escala">
          <strong>{TEXTOS_ESCALA.titulo}:</strong>{' '}
          {rangos
            .map((r) => `${r.etiqueta} ${formatearNota(r.min, ',')} a ${formatearNota(r.max, ',')}`)
            .join(' · ')}
        </p>
      )}
      <p className="cons-imprimir__pie">
        El promedio es una ayuda; la nota definitiva la decide el SIEE de su colegio.
      </p>
    </section>
  );
}
