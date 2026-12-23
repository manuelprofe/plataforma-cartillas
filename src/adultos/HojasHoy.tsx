// Hojas laterales de la pantalla Hoy: horario semanal, detalle de clase, planeación de una página
// y resumen de "Falta por hacer".
import { FirmaHoja } from '../marca/FirmaHoja';
import { useState } from 'react';
import { DIAS_ESCOLARES, formatearHoraCo } from '../horarioEscolar';
import { navegar } from '../navegacion';
import { abrirFichasConTema, RUTA_FICHAS } from '../armador/fichas/ruta';
import { Boton, EtiquetaMateria, HojaLateral, MATERIAS_INFO, type ClaveMateria } from './base';
import { Icono } from './Icono';
import {
  guardarHorarioClases,
  nuevoIdBloque,
  type BloqueClase,
  type DiaLaboral,
} from './horarioClases';
import {
  generarPlaneacionDia,
  guardarPlaneacionDia,
  obtenerPlaneacionDia,
  type PlaneacionDia,
} from './planeacionHoy';
import type { GrupoDoc } from './docente';

const MATERIAS_LISTA: ClaveMateria[] = ['matematicas', 'espanol', 'ingles', 'artistica'];

// ---------------------------------------------------------------- Editor de horario semanal

export function EditorHorarioSheet({
  bloquesIniciales,
  grupos,
  alGuardar,
  alCerrar,
}: {
  bloquesIniciales: BloqueClase[];
  grupos: GrupoDoc[];
  alGuardar: (nuevos: BloqueClase[]) => void;
  alCerrar: () => void;
}) {
  const primerGrupo = grupos[0];
  const [filas, setFilas] = useState<BloqueClase[]>(() =>
    bloquesIniciales.length > 0
      ? bloquesIniciales
      : [
          {
            id: nuevoIdBloque(),
            dia: 1,
            inicio: '07:30',
            fin: '08:30',
            grupoId: primerGrupo?.id ?? '',
            grupoNombre: primerGrupo?.nombre ?? 'Mi grupo',
            materia: 'matematicas',
          },
        ],
  );
  const [error, setError] = useState<string | null>(null);

  const agregarFila = () => {
    const ultima = filas[filas.length - 1];
    setFilas((prev) => [
      ...prev,
      {
        id: nuevoIdBloque(),
        dia: ultima?.dia ?? 1,
        inicio: ultima?.fin ?? '08:30',
        fin: '09:30',
        grupoId: ultima?.grupoId || primerGrupo?.id || '',
        grupoNombre: ultima?.grupoNombre || primerGrupo?.nombre || 'Mi grupo',
        materia: ultima?.materia ?? 'espanol',
      },
    ]);
  };

  const cambiar = (id: string, patch: Partial<BloqueClase>) => {
    setFilas((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));
  };

  const quitar = (id: string) => {
    setFilas((prev) => prev.filter((f) => f.id !== id));
  };

  const guardar = () => {
    for (const f of filas) {
      if (!f.grupoNombre.trim()) {
        setError('Cada clase debe tener un grupo.');
        return;
      }
      if (f.fin <= f.inicio) {
        setError('La hora de fin debe ser después de la hora de inicio.');
        return;
      }
    }
    setError(null);
    const guardados = guardarHorarioClases(filas);
    alGuardar(guardados);
    alCerrar();
  };

  return (
    <HojaLateral
      titulo="Horario semanal"
      subtitulo="Escríbalo una vez; se guarda en este aparato para armar «Mi día»."
      ancha
      alCerrar={alCerrar}
    >
      <div className="hoy-horario-lista">
        {filas.length === 0 ? (
          <p className="sec">No hay clases en el horario. Agregue una fila para empezar.</p>
        ) : (
          filas.map((f, idx) => (
            <div key={f.id} className="hoy-horario-fila">
              <div className="hoy-horario-fila__grid">
                <div className="campo">
                  <label htmlFor={`hor-dia-${idx}`}>Día</label>
                  <select
                    id={`hor-dia-${idx}`}
                    value={f.dia}
                    onChange={(e) => cambiar(f.id, { dia: Number(e.target.value) as DiaLaboral })}
                  >
                    {DIAS_ESCOLARES.map((d) => (
                      <option key={d.dia} value={d.dia}>
                        {d.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="campo">
                  <label htmlFor={`hor-ini-${idx}`}>Inicio</label>
                  <input
                    id={`hor-ini-${idx}`}
                    type="time"
                    value={f.inicio}
                    onChange={(e) => cambiar(f.id, { inicio: e.target.value })}
                  />
                </div>

                <div className="campo">
                  <label htmlFor={`hor-fin-${idx}`}>Fin</label>
                  <input
                    id={`hor-fin-${idx}`}
                    type="time"
                    value={f.fin}
                    onChange={(e) => cambiar(f.id, { fin: e.target.value })}
                  />
                </div>

                <div className="campo">
                  <label htmlFor={`hor-grp-${idx}`}>Grupo</label>
                  {grupos.length > 0 ? (
                    <select
                      id={`hor-grp-${idx}`}
                      value={f.grupoId}
                      onChange={(e) => {
                        const g = grupos.find((x) => x.id === e.target.value);
                        cambiar(f.id, {
                          grupoId: e.target.value,
                          grupoNombre: g?.nombre ?? f.grupoNombre,
                        });
                      }}
                    >
                      {grupos.map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.nombre}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={`hor-grp-${idx}`}
                      type="text"
                      value={f.grupoNombre}
                      onChange={(e) => cambiar(f.id, { grupoNombre: e.target.value })}
                      placeholder="Ej. 3°A"
                    />
                  )}
                </div>

                <div className="campo">
                  <label htmlFor={`hor-mat-${idx}`}>Materia</label>
                  <select
                    id={`hor-mat-${idx}`}
                    value={f.materia}
                    onChange={(e) => cambiar(f.id, { materia: e.target.value as ClaveMateria })}
                  >
                    {MATERIAS_LISTA.map((m) => (
                      <option key={m} value={m}>
                        {MATERIAS_INFO[m].nombre}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="button"
                className="hoy-horario-fila__quitar"
                aria-label="Quitar esta clase"
                onClick={() => quitar(f.id)}
              >
                <Icono nombre="cerrar" tam={18} />
              </button>
            </div>
          ))
        )}
      </div>

      {error && (
        <p className="mensaje mensaje--error" role="alert">
          {error}
        </p>
      )}

      <div className="acciones">
        <Boton icono="crear" onClick={agregarFila}>
          Agregar clase
        </Boton>
        <Boton variante="primario" icono="marca" onClick={guardar}>
          Guardar horario
        </Boton>
      </div>
    </HojaLateral>
  );
}

// ---------------------------------------------------------------- Detalle de clase (desde «Sigue ahora» o «Tu día»)

export interface DatosDetalleClase {
  grupo: GrupoDoc;
  materia: ClaveMateria;
  fecha: string;
  horaTexto: string;
  temaId: string | null;
  temaNombre: string;
  temaTitulo: string;
  cartillaId: string;
  unidad?: string;
  actividades: string[];
  juego?: { id: string; titulo: string } | null;
  ficha?: { id: string; titulo: string } | null;
  puedeMarcarDada?: boolean;
}

export function DetalleClaseSheet({
  datos,
  marcandoClase,
  alMarcarClaseDada,
  alAbrirPlaneacion,
  alProyectar,
  alCerrar,
}: {
  datos: DatosDetalleClase;
  marcandoClase: boolean;
  alMarcarClaseDada?: () => void;
  alAbrirPlaneacion: (plan: PlaneacionDia) => void;
  alProyectar: () => void;
  alCerrar: () => void;
}) {
  const [planeacion, setPlaneacion] = useState<PlaneacionDia | null>(() =>
    obtenerPlaneacionDia(datos.grupo.id, datos.fecha, datos.materia),
  );
  const [generando, setGenerando] = useState(false);

  const manejarPlaneacion = async () => {
    if (planeacion) {
      alAbrirPlaneacion(planeacion);
      return;
    }
    setGenerando(true);
    try {
      const nueva = await generarPlaneacionDia(datos.grupo, datos.fecha, datos.materia);
      setPlaneacion(nueva);
      alAbrirPlaneacion(nueva);
    } finally {
      setGenerando(false);
    }
  };

  const abrirFicha = () => {
    if (datos.unidad) {
      alCerrar();
      abrirFichasConTema(datos.cartillaId, datos.unidad);
    } else if (datos.temaId && datos.ficha && !datos.ficha.id.startsWith('armador:')) {
      alCerrar();
      navegar(`/docente/planear/${encodeURIComponent(datos.temaId)}/${encodeURIComponent(datos.ficha.id)}`);
    } else {
      alCerrar();
      navegar(RUTA_FICHAS);
    }
  };

  const abrirJuego = () => {
    alCerrar();
    navegar('/docente/juegos');
  };

  return (
    <HojaLateral
      titulo={`${datos.grupo.nombre} · ${MATERIAS_INFO[datos.materia].nombre}`}
      subtitulo={datos.horaTexto}
      alCerrar={alCerrar}
    >
      <div className="hoy-detalle-clase__cab" data-materia={datos.materia}>
        <EtiquetaMateria materia={datos.materia} />
        <h3 className="h3">{datos.temaNombre}</h3>
        {datos.temaTitulo && datos.temaTitulo !== datos.temaNombre && (
          <p className="meta">{datos.temaTitulo}</p>
        )}
      </div>

      <div className="hoy-detalle-clase__acciones">
        <Boton variante="primario" icono="proyectar" ancho onClick={alProyectar}>
          Proyectar
        </Boton>
        <Boton
          icono="documento"
          ancho
          disabled={generando}
          onClick={() => void manejarPlaneacion()}
        >
          {generando ? 'Armando planeación…' : planeacion ? 'Ver planeación' : 'Generar planeación'}
        </Boton>
      </div>

      <div className="hoy-detalle-clase__bloque">
        <p className="hoy-detalle-clase__sub">Actividades de la clase</p>
        {planeacion ? (
          <ul className="hoy-detalle-clase__fases">
            <li>
              <strong>Inicio:</strong> {planeacion.inicio}
            </li>
            <li>
              <strong>Desarrollo:</strong> {planeacion.desarrollo}
            </li>
            <li>
              <strong>Cierre:</strong> {planeacion.cierre}
            </li>
          </ul>
        ) : datos.actividades.length > 0 ? (
          <ul className="hoy-detalle-clase__fases">
            {datos.actividades.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        ) : (
          <ul className="hoy-detalle-clase__fases">
            <li>
              <strong>Inicio (10 min):</strong> Saludo con Goma y exploración con ejemplos cercanos.
            </li>
            <li>
              <strong>Desarrollo (25 min):</strong> Actividad principal en el proyector y trabajo en equipos.
            </li>
            <li>
              <strong>Cierre (10 min):</strong> Puesta en común y calcomanías del grupo.
            </li>
          </ul>
        )}
      </div>

      <div className="hoy-detalle-clase__recursos">
        <button type="button" className="hoy-recurso-btn" onClick={abrirJuego}>
          <Icono nombre="juegos" tam={24} />
          <span>
            <strong>Juego recomendado</strong>
            <span className="meta">{datos.juego?.titulo ?? 'Abrir Sala de juegos'}</span>
          </span>
        </button>

        <button type="button" className="hoy-recurso-btn" onClick={abrirFicha}>
          <Icono nombre="imprimir" tam={24} />
          <span>
            <strong>Ficha para imprimir</strong>
            <span className="meta">{datos.ficha?.titulo ?? 'Abrir armador de fichas'}</span>
          </span>
        </button>
      </div>

      {datos.puedeMarcarDada && alMarcarClaseDada && (
        <Boton icono="marca" ancho disabled={marcandoClase} onClick={alMarcarClaseDada}>
          {marcandoClase ? 'Guardando…' : 'Marcar clase dada'}
        </Boton>
      )}
    </HojaLateral>
  );
}

// ---------------------------------------------------------------- Vista / editor de planeación de una página

export function VistaPlaneacionSheet({
  inicial,
  alGuardar,
  alProyectar,
  alCerrar,
}: {
  inicial: PlaneacionDia;
  alGuardar: (p: PlaneacionDia) => void;
  alProyectar: () => void;
  alCerrar: () => void;
}) {
  const [plan, setPlan] = useState<PlaneacionDia>(inicial);
  const [guardado, setGuardado] = useState(false);

  const actualizar = (patch: Partial<PlaneacionDia>) => {
    setPlan((prev) => ({ ...prev, ...patch }));
    setGuardado(false);
  };

  const guardar = () => {
    const res = guardarPlaneacionDia(plan);
    setPlan(res);
    setGuardado(true);
    alGuardar(res);
  };

  return (
    <HojaLateral
      titulo="Planeación de hoy"
      subtitulo={`${plan.grupoNombre} · ${MATERIAS_INFO[plan.materia].nombre} · ${plan.periodo} · ${plan.fecha}`}
      ancha
      alCerrar={alCerrar}
    >
      <div className="hoy-planeacion-doc" data-materia={plan.materia}>
        <div className="hoy-planeacion-doc__cab">
          <EtiquetaMateria materia={plan.materia} />
          <h3 className="h2">{plan.temaNombre}</h3>
          <p className="meta">{plan.temaTitulo}</p>
        </div>

        <div className="campo">
          <label htmlFor="plan-proposito">Propósito de la clase</label>
          <textarea
            id="plan-proposito"
            className="hoy-planeacion-doc__area"
            rows={2}
            value={plan.proposito}
            onChange={(e) => actualizar({ proposito: e.target.value })}
          />
        </div>

        <div className="campo">
          <label htmlFor="plan-inicio">1. Inicio</label>
          <textarea
            id="plan-inicio"
            className="hoy-planeacion-doc__area"
            rows={3}
            value={plan.inicio}
            onChange={(e) => actualizar({ inicio: e.target.value })}
          />
        </div>

        <div className="campo">
          <label htmlFor="plan-desarrollo">2. Desarrollo</label>
          <textarea
            id="plan-desarrollo"
            className="hoy-planeacion-doc__area"
            rows={4}
            value={plan.desarrollo}
            onChange={(e) => actualizar({ desarrollo: e.target.value })}
          />
        </div>

        <div className="campo">
          <label htmlFor="plan-cierre">3. Cierre</label>
          <textarea
            id="plan-cierre"
            className="hoy-planeacion-doc__area"
            rows={3}
            value={plan.cierre}
            onChange={(e) => actualizar({ cierre: e.target.value })}
          />
        </div>

        <div className="campo">
          <label htmlFor="plan-materiales">Materiales (uno por línea)</label>
          <textarea
            id="plan-materiales"
            className="hoy-planeacion-doc__area"
            rows={3}
            value={plan.materiales.join('\n')}
            onChange={(e) =>
              actualizar({
                materiales: e.target.value
                  .split('\n')
                  .map((x) => x.trim())
                  .filter(Boolean),
              })
            }
          />
        </div>

        <div className="hoy-planeacion-doc__extras">
          <div>
            <strong>Juego recomendado:</strong>{' '}
            <span>{plan.juegoRecomendado?.titulo ?? 'Disponible en Sala de juegos'}</span>
          </div>
          <div>
            <strong>Ficha sugerida:</strong>{' '}
            <span>{plan.fichaRecomendada?.titulo ?? 'Disponible en Armar ficha'}</span>
          </div>
        </div>
      </div>
      <FirmaHoja />

      {guardado && (
        <p className="mensaje mensaje--ok" role="status">
          Cambios guardados en este aparato.
        </p>
      )}

      <div className="acciones no-imprimir">
        <Boton variante="primario" icono="marca" onClick={guardar}>
          Guardar cambios
        </Boton>
        <Boton icono="imprimir" onClick={() => window.print()}>
          Imprimir
        </Boton>
        <Boton icono="proyectar" onClick={alProyectar}>
          Abrir en proyector
        </Boton>
      </div>
    </HojaLateral>
  );
}

// ---------------------------------------------------------------- Detalle de "Falta por hacer"

export function FaltaPorHacerSheet({
  sinAnimoCount,
  buzonCount,
  tareasCount,
  alIrAnimo,
  alAbrirBuzon,
  alAbrirTareas,
  alCerrar,
}: {
  sinAnimoCount: number;
  buzonCount: number;
  tareasCount: number;
  alIrAnimo: () => void;
  alAbrirBuzon: () => void;
  alAbrirTareas: () => void;
  alCerrar: () => void;
}) {
  return (
    <HojaLateral
      titulo="Falta por hacer"
      subtitulo="Pendientes del día en este grupo"
      alCerrar={alCerrar}
    >
      <div className="hoy-pendientes-lista">
        <button type="button" className="hoy-recurso-btn" onClick={alIrAnimo}>
          <Icono nombre="animo" tam={24} />
          <span>
            <strong>Ánimo sin marcar</strong>
            <span className="meta">
              {sinAnimoCount === 0
                ? 'Todo el grupo tiene su carita de hoy'
                : `${sinAnimoCount} ${sinAnimoCount === 1 ? 'niño pendiente' : 'niños pendientes'}`}
            </span>
          </span>
        </button>

        <button type="button" className="hoy-recurso-btn" onClick={alAbrirBuzon}>
          <Icono nombre="buzon" tam={24} />
          <span>
            <strong>Buzón de familias</strong>
            <span className="meta">
              {buzonCount === 0
                ? 'Sin mensajes pendientes'
                : `${buzonCount} ${buzonCount === 1 ? 'mensaje por responder' : 'mensajes por responder'}`}
            </span>
          </span>
        </button>

        <button type="button" className="hoy-recurso-btn" onClick={alAbrirTareas}>
          <Icono nombre="mochila" tam={24} />
          <span>
            <strong>Tareas por revisar</strong>
            <span className="meta">
              {tareasCount === 0
                ? 'Sin entregas pendientes'
                : `${tareasCount} ${tareasCount === 1 ? 'entrega pendiente' : 'entregas pendientes'}`}
            </span>
          </span>
        </button>

        <button
          type="button"
          className="hoy-recurso-btn"
          onClick={() => {
            alCerrar();
            navegar(RUTA_FICHAS);
          }}
        >
          <Icono nombre="imprimir" tam={24} />
          <span>
            <strong>Fichas por imprimir</strong>
            <span className="meta">Abrir el armador de fichas listas para el salón</span>
          </span>
        </button>
      </div>
    </HojaLateral>
  );
}

/** Formatea un rango "07:30" - "08:30" como "7:30 – 8:30 a. m.". */
export function rangoHoraCorto(inicio: string, fin: string): string {
  return `${formatearHoraCo(inicio)} – ${formatearHoraCo(fin)}`;
}
