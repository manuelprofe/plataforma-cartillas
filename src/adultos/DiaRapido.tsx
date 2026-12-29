// Piezas del panel «Hoy»: la asistencia a un toque y lo que falta por hacer. La asistencia se toma en una hoja donde todos
// empiezan presentes: si nadie faltó, son dos toques.
import { useEffect, useRef, useState } from 'react';
import { Boton, HojaLateral } from './base';
import { PuntoGrupo } from './Cuadros';
import { Icono } from './Icono';
import { iconoPelota, pelotaDe } from '../pelotas';
import type { Nino } from './docente';
import type { ColorGrupo } from './grupoElegido';
import type { EstadoAsistencia } from './registro';

type NombreIcono = Parameters<typeof Icono>[0]['nombre'];

export interface PendienteHoy {
  id: string;
  icono: NombreIcono;
  texto: string;
  grupo?: { nombre: string; color: ColorGrupo };
  alTocar: () => void;
}

/** La asistencia, siempre al lado de la clase que sigue. */
export function BotonAsistencia({ ninos, faltaron, tomada, avisos, alTocar }: { ninos: number; faltaron: number; tomada: boolean; avisos: number; alTocar: () => void }) {
  const detalle = !ninos ? 'Sin niños aún' : !tomada ? (avisos === 0 ? 'Por tomar' : avisos === 1 ? 'Avisaron que 1 no va' : `Avisaron que ${avisos} no van`) : faltaron === 0 ? 'Vinieron todos' : faltaron === 1 ? 'Faltó 1' : `Faltaron ${faltaron}`;
  return (
    <button type="button" className="hoy-asistir" disabled={!ninos} onClick={alTocar}>
      <span className="hoy-rapido__ico" data-tono="asistencia" data-hecho={tomada || undefined} aria-hidden="true">
        <Icono nombre={tomada ? 'marca' : 'asistencia'} tam={30} />
      </span>
      <span>
        <strong>Asistencia</strong>
        <span className="hoy-rapido__detalle">{detalle}</span>
      </span>
    </button>
  );
}

/** Lo que falta por hacer hoy, a un toque; `null` mientras cargan los datos del grupo. */
export function PendientesHoy({ pendientes }: { pendientes: PendienteHoy[] | null }) {
  const [todos, setTodos] = useState(false);
  if (!pendientes) return null;
  const visibles = todos ? pendientes : pendientes.slice(0, 2);
  return (
    <div className="hoy-pendientes" role="group" aria-label="Pendientes de hoy">
      <h2 className="hoy-pendientes__titulo">Pendientes de hoy</h2>
      {pendientes.length === 0 ? (
        <p className="hoy-pendientes__listo">
          <Icono nombre="marca" tam={20} /> Todo al día
        </p>
      ) : (
        visibles.map((x) => (
          <button key={x.id} type="button" className="hoy-pendientes__item" data-pendiente={x.id} onClick={x.alTocar}>
            <Icono nombre={x.icono} tam={22} />
            {x.grupo && (
              <span className="hoy-pendientes__grupo">
                <PuntoGrupo color={x.grupo.color} />
                <span>{x.grupo.nombre}</span>
              </span>
            )}
            <span>{x.texto}</span>
          </button>
        ))
      )}
      {pendientes.length > visibles.length && (
        <button type="button" className="hoy-pendientes__mas" onClick={() => setTodos(true)}>
          Ver {pendientes.length - visibles.length} más
        </button>
      )}
    </div>
  );
}

const SIGUIENTE: Record<EstadoAsistencia, EstadoAsistencia> = { presente: 'ausente', ausente: 'excusa', excusa: 'presente' };
const PALABRA: Record<EstadoAsistencia, string> = { presente: 'Vino', ausente: 'Faltó', excusa: 'Excusa' };

export function HojaAsistenciaHoy({
  grupo,
  ninos,
  inicial,
  tomada,
  avisos,
  rutaHistorial,
  alGuardar,
  alCerrar,
}: {
  grupo: string;
  ninos: Nino[];
  inicial: Record<string, EstadoAsistencia>;
  tomada: boolean;
  /** Lo que avisaron las familias: niño y motivo. */
  avisos: Record<string, string>;
  rutaHistorial: string;
  alGuardar: (mapa: Record<string, EstadoAsistencia>) => void;
  alCerrar: () => void;
}) {
  // Quien avisó llega propuesto con excusa; mirar y cerrar no guarda nada: el docente confirma al guardar.
  const [mapa, setMapa] = useState(() => ({
    ...(tomada ? {} : Object.fromEntries(ninos.filter((n) => avisos[n.id]).map((n) => [n.id, 'excusa' as const]))),
    ...inicial,
  }));
  const lista = [...ninos].sort((a, b) => Number(Boolean(avisos[b.id])) - Number(Boolean(avisos[a.id])));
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
        {lista.map((n) => {
          const estado = mapa[n.id] ?? 'presente';
          return (
            <button
              key={n.id}
              type="button"
              className="hoy-lista-asist__nino"
              data-estado={estado}
              data-aviso={avisos[n.id] ? '' : undefined}
              aria-label={`${n.apodo}: ${PALABRA[estado]}. ${avisos[n.id] ? `La familia avisó: ${avisos[n.id]}. ` : ''}Tocar para cambiar`}
              onClick={() => {
                setMapa((m) => ({ ...m, [n.id]: SIGUIENTE[m[n.id] ?? 'presente'] }));
                setCambio(true);
              }}
            >
              <img src={iconoPelota(pelotaDe(n.pelota))} alt="" width="36" height="36" />
              <span className="hoy-lista-asist__nombre">
                {n.apodo}
                {avisos[n.id] && <span className="hoy-lista-asist__aviso">Avisó la familia: {avisos[n.id]}</span>}
              </span>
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
