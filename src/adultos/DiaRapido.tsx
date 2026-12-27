// Arranque del panel «Hoy»: lo de todos los días a un toque (asistencia, notas, tareas y
// proyectar) y, debajo, lo que falta por hacer. La asistencia se toma en una hoja donde todos
// empiezan presentes: si nadie faltó, son dos toques.
import { useEffect, useRef, useState } from 'react';
import { Boton, Enlace, HojaLateral } from './base';
import { Icono } from './Icono';
import { iconoPelota, pelotaDe } from '../pelotas';
import type { Nino } from './docente';
import type { EstadoAsistencia } from './registro';

type NombreIcono = Parameters<typeof Icono>[0]['nombre'];

export interface PendienteHoy {
  id: string;
  icono: NombreIcono;
  texto: string;
  alTocar: () => void;
}

export function DiaRapido({
  ninos,
  faltaron,
  asistenciaTomada,
  rutaNotas,
  rutaTareas,
  pendientes,
  alAsistencia,
  alProyectar,
}: {
  ninos: number;
  faltaron: number;
  asistenciaTomada: boolean;
  rutaNotas: string;
  rutaTareas: string;
  /** null mientras cargan los datos del grupo. */
  pendientes: PendienteHoy[] | null;
  alAsistencia: () => void;
  alProyectar: () => void;
}) {
  const detalleAsistencia = !ninos
    ? 'Sin niños aún'
    : !asistenciaTomada
      ? 'Por tomar'
      : faltaron === 0
        ? 'Vinieron todos'
        : faltaron === 1
          ? 'Faltó 1'
          : `Faltaron ${faltaron}`;
  return (
    <section className="hoy-rapido" aria-label="Actividades de hoy">
      <div className="hoy-rapido__botones">
        <button type="button" className="hoy-rapido__boton" disabled={!ninos} onClick={alAsistencia}>
          <span className="hoy-rapido__ico" data-tono="asistencia" data-hecho={asistenciaTomada || undefined} aria-hidden="true"><Icono nombre={asistenciaTomada ? 'marca' : 'asistencia'} tam={30} /></span>
          <strong>Asistencia</strong>
          <span className="hoy-rapido__detalle">{detalleAsistencia}</span>
        </button>
        <Enlace className="hoy-rapido__boton" ruta={rutaNotas}>
          <span className="hoy-rapido__ico" data-tono="notas" aria-hidden="true"><Icono nombre="registro" tam={30} /></span>
          <strong>Notas</strong>
          <span className="hoy-rapido__detalle">Ver y registrar</span>
        </Enlace>
        <Enlace className="hoy-rapido__boton" ruta={rutaTareas}>
          <span className="hoy-rapido__ico" data-tono="tareas" aria-hidden="true"><Icono nombre="mochila" tam={30} /></span>
          <strong>Tareas</strong>
          <span className="hoy-rapido__detalle">Dejar y revisar</span>
        </Enlace>
        <button type="button" className="hoy-rapido__boton" onClick={alProyectar}>
          <span className="hoy-rapido__ico" data-tono="proyectar" aria-hidden="true"><Icono nombre="proyectar" tam={30} /></span>
          <strong>Proyectar</strong>
          <span className="hoy-rapido__detalle">La clase de hoy</span>
        </button>
      </div>

      {pendientes && (
        <div className="hoy-pendientes" role="group" aria-label="Pendientes de hoy">
          <h2 className="hoy-pendientes__titulo">Pendientes de hoy</h2>
          {pendientes.length === 0 ? (
            <p className="hoy-pendientes__listo">
              <Icono nombre="marca" tam={20} /> Todo al día
            </p>
          ) : (
            pendientes.map((x) => (
              <button key={x.id} type="button" className="hoy-pendientes__item" data-pendiente={x.id} onClick={x.alTocar}>
                <Icono nombre={x.icono} tam={22} />
                {x.texto}
              </button>
            ))
          )}
        </div>
      )}
    </section>
  );
}

const SIGUIENTE: Record<EstadoAsistencia, EstadoAsistencia> = { presente: 'ausente', ausente: 'excusa', excusa: 'presente' };
const PALABRA: Record<EstadoAsistencia, string> = { presente: 'Vino', ausente: 'Faltó', excusa: 'Excusa' };

export function HojaAsistenciaHoy({
  grupo,
  ninos,
  inicial,
  tomada,
  rutaHistorial,
  alGuardar,
  alCerrar,
}: {
  grupo: string;
  ninos: Nino[];
  inicial: Record<string, EstadoAsistencia>;
  tomada: boolean;
  rutaHistorial: string;
  alGuardar: (mapa: Record<string, EstadoAsistencia>) => void;
  alCerrar: () => void;
}) {
  const [mapa, setMapa] = useState(inicial);
  const [cambio, setCambio] = useState(false);
  const faltan = ninos.filter((n) => (mapa[n.id] ?? 'presente') !== 'presente').length;
  // Si ya marcó a alguien, cerrar la hoja (con la X, afuera o con Escape) también guarda: lo tocado no se pierde.
  const pendiente = useRef<(() => void) | null>(null);
  useEffect(() => {
    pendiente.current = cambio ? () => alGuardar(mapa) : null;
  });
  useEffect(() => () => pendiente.current?.(), []);
  const listo = () => {
    if (!cambio && !tomada) alGuardar(mapa);
    alCerrar();
  };
  return (
    <HojaLateral
      titulo="Asistencia de hoy"
      subtitulo={`${grupo} · Toque a quien faltó`}
      alCerrar={alCerrar}
    >
      <div className="hoy-lista-asist">
        {ninos.map((n) => {
          const estado = mapa[n.id] ?? 'presente';
          return (
            <button
              key={n.id}
              type="button"
              className="hoy-lista-asist__nino"
              data-estado={estado}
              aria-label={`${n.apodo}: ${PALABRA[estado]}. Tocar para cambiar`}
              onClick={() => {
                setMapa((m) => ({ ...m, [n.id]: SIGUIENTE[m[n.id] ?? 'presente'] }));
                setCambio(true);
              }}
            >
              <img src={iconoPelota(pelotaDe(n.pelota))} alt="" width="36" height="36" />
              <span className="hoy-lista-asist__nombre">{n.apodo}</span>
              <span className="hoy-lista-asist__estado">{PALABRA[estado]}</span>
            </button>
          );
        })}
      </div>
      <p className="meta">Otro toque marca excusa, y uno más vuelve a presente.</p>
      <Boton variante="texto" icono="calendario" ruta={rutaHistorial}>
        Ver otros días
      </Boton>
      <div className="hoy-lista-asist__pie">
        <Boton variante="primario" icono="marca" ancho onClick={listo}>
          {faltan === 0 ? 'Guardar: todos vinieron' : faltan === 1 ? 'Guardar: faltó 1' : `Guardar: faltaron ${faltan}`}
        </Boton>
      </div>
    </HojaLateral>
  );
}
