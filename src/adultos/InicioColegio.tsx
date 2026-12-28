// Inicio del coordinador o rector (/colegio): "Hoy en el colegio".
// Responde una sola pregunta ("¿qué tengo que atender hoy?") con tarjetas de aviso de una sola
// pieza y un resumen semanal compacto que lleva a Avance. Nunca muestra nombres de niños ni
// rankings de docentes.
import { useState, type ReactNode } from 'react';
import './inicioColegio.css';
import { Boton, Encabezado, Enlace, Panel, Vacio } from './base';
import { useCarga, useTitulo } from './comun';
import { leer } from './cuenta';
import {
  cifrasGrupos,
  estadoInvitacion,
  listarInvitaciones,
  type Cifra,
  type Invitacion,
} from './datos';
import { entregasColegio, rutaEntrega, type Entrega } from './entregas';
import { Icono, type NombreIcono } from './Icono';
import { alertasDeGrupos, totales } from './tablero/ResumenColegio';
import { ilustracionTarjeta } from './tarjetas';

const fmt = (n: number) => n.toLocaleString('es-CO');

function saludoSegunHora(ahora = new Date()): string {
  const h = ahora.getHours();
  if (h < 12) return 'Buenos días';
  if (h < 19) return 'Buenas tardes';
  return 'Buenas noches';
}

function fechaHoyCo(ahora = new Date()): string {
  const texto = new Intl.DateTimeFormat('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(ahora);
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/** Resume 1, 2 o varios nombres sin cortar texto con puntos suspensivos. */
function resumenLista(nombres: string[]): string {
  if (nombres.length === 0) return '';
  if (nombres.length === 1) return nombres[0];
  if (nombres.length === 2) return `${nombres[0]} y ${nombres[1]}`;
  return `${nombres[0]}, ${nombres[1]} y ${nombres.length - 2} más`;
}

interface DatosInicio {
  grupos: Cifra[];
  entregas: Entrega[] | null;
  invitaciones: Invitacion[] | null;
}

async function cargarInicio(): Promise<DatosInicio> {
  const [todos, entregas, invitaciones, archivados] = await Promise.all([
    cifrasGrupos(),
    entregasColegio().catch(() => null),
    listarInvitaciones().catch(() => null),
    leer<{ id: string }>('grupos', 'select=id&archivado_en=not.is.null').catch(() => []),
  ]);
  const fuera = new Set(archivados.map((g) => g.id));
  const grupos = todos.filter((g) => !fuera.has(g.grupo_id));
  return { grupos, entregas, invitaciones };
}

export function InicioColegio({ nombre, sinRed }: { nombre?: string; sinRed: boolean }) {
  useTitulo('Hoy en el colegio');
  const carga = useCarga(cargarInicio, 'inicio-colegio');
  const primerNombre = nombre?.trim().split(/\s+/)[0];
  const lineaSaludo = `${saludoSegunHora()}${primerNombre ? `, ${primerNombre}` : ''} · ${fechaHoyCo()}`;

  return (
    <div className="inicio-colegio">
      <Encabezado titulo="Hoy en el colegio" meta={lineaSaludo} ilustracion="colegio" />

      {carga.datos === undefined ? (
        carga.cargando ? (
          <EsqueletoInicio />
        ) : (
          <Panel>
            <Vacio
              titulo="No se pudo cargar el resumen de hoy"
              texto={
                sinRed
                  ? 'No hay conexión en este momento y todavía no hay datos guardados en este aparato, así que intente de nuevo cuando vuelva la señal.'
                  : (carga.error ?? 'No pudimos abrir el resumen del colegio en este momento, así que intente de nuevo.')
              }
            >
              <Boton variante="primario" onClick={carga.recargar} disabled={sinRed}>
                Reintentar
              </Boton>
            </Vacio>
          </Panel>
        )
      ) : (
        <>
          {carga.error && (
            <p className="nota" role="alert">
              {carga.error}{' '}
              <Boton variante="texto" onClick={carga.recargar}>
                Reintentar
              </Boton>
            </p>
          )}

          {carga.datos.grupos.length === 0 ? (
            <TarjetaPrimerGrupo invitaciones={carga.datos.invitaciones} />
          ) : (
            <>
              <ParaAtenderHoy
                grupos={carga.datos.grupos}
                entregas={carga.datos.entregas}
                invitaciones={carga.datos.invitaciones}
              />
              <ResumenSemanal grupos={carga.datos.grupos} entregas={carga.datos.entregas} />
            </>
          )}
        </>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- Primera visita sin grupos

function TarjetaPrimerGrupo({ invitaciones }: { invitaciones: Invitacion[] | null }) {
  const pendientes = (invitaciones ?? []).filter((i) => i.rol === 'docente' && !i.aceptada).length;
  const arte = ilustracionTarjeta('grupo');
  return (
    <section className="panel inicio-primer-paso" aria-labelledby="inicio-primer-paso-titulo">
      <div className="inicio-primer-paso__cuerpo">
        <div className="inicio-primer-paso__info">
          <span className="inicio-primer-paso__arte" aria-hidden="true">
            {arte ? (
              <img src={arte} alt="" width={72} height={72} decoding="async" />
            ) : (
              <Icono nombre="grupos" tam={34} />
            )}
          </span>
          <div className="inicio-primer-paso__texto">
            <h2 id="inicio-primer-paso-titulo">Crear el primer grupo o invitar docentes</h2>
            <p className="sec">
              Cuando invite a su equipo docente y cree el primer grupo, aquí verá lo que necesita su atención cada día y el resumen semanal del colegio.
              {pendientes > 0
                ? ` Por ahora tiene ${pendientes === 1 ? '1 invitación de docente sin aceptar' : `${pendientes} invitaciones de docentes sin aceptar`} para revisar en Docentes.`
                : ''}
            </p>
          </div>
        </div>
        <div className="inicio-primer-paso__accion">
          <Boton variante="primario" icono="crear" ruta="/colegio/docentes" ancho>
            Ir a Docentes
          </Boton>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- Para atender hoy

interface AvisoHoy {
  clave: string;
  ruta: string;
  icono: NombreIcono;
  titulo: string;
  detalle: string;
  prioritaria?: boolean;
  aviso?: boolean;
}

function TarjetaAviso({ item }: { item: AvisoHoy }) {
  return (
    <Enlace
      ruta={item.ruta}
      className={`inicio-accion${item.prioritaria ? ' inicio-accion--prioritaria' : ''}`}
    >
      <span
        className={item.aviso ? 'inicio-accion__ico inicio-accion__ico--aviso' : 'inicio-accion__ico'}
        aria-hidden="true"
      >
        <Icono nombre={item.icono} />
      </span>
      <span className="inicio-accion__texto">
        <span className="inicio-accion__titulo">{item.titulo}</span>
        <span className="inicio-accion__detalle">{item.detalle}</span>
      </span>
      <span className="inicio-accion__flecha" aria-hidden="true">
        <Icono nombre="siguiente" tam={18} />
      </span>
    </Enlace>
  );
}

function ParaAtenderHoy({
  grupos,
  entregas,
  invitaciones,
}: {
  grupos: Cifra[];
  entregas: Entrega[] | null;
  invitaciones: Invitacion[] | null;
}) {
  const [mostrarTodos, setMostrarTodos] = useState(false);

  const porRevisar = entregas?.filter((e) => e.estado === 'por-revisar').length ?? 0;

  const invDocentes = (invitaciones ?? []).filter((i) => i.rol === 'docente' && !i.aceptada);
  const vencidas = invDocentes.filter((i) => estadoInvitacion(i) === 'vencida');
  const pendientes = invDocentes.filter((i) => estadoInvitacion(i) === 'pendiente');

  const alertas = alertasDeGrupos(grupos);

  const avisos: AvisoHoy[] = [];

  if (porRevisar > 0) {
    avisos.push({
      clave: 'por-revisar',
      // Con una sola, se abre ella misma: revisar y aprobar queda a un toque.
      ruta: porRevisar === 1 ? rutaEntrega(entregas!.find((e) => e.estado === 'por-revisar')!) : '/colegio/planeaciones',
      icono: 'planear',
      prioritaria: true,
      titulo: porRevisar === 1 ? '1 planeación por revisar' : `${porRevisar} planeaciones por revisar`,
      detalle:
        porRevisar === 1
          ? 'Un docente entregó su planeación y espera su revisión.'
          : 'Hay entregas de sus docentes esperando su revisión.',
    });
  }

  if (vencidas.length > 0) {
    avisos.push({
      clave: 'vencidas',
      ruta: '/colegio/docentes',
      icono: 'buzon',
      aviso: true,
      titulo:
        vencidas.length === 1
          ? '1 invitación de docente vencida'
          : `${vencidas.length} invitaciones de docentes vencidas`,
      detalle:
        vencidas.length === 1
          ? vencidas[0].del_dueno
            ? `${vencidas[0].nombre}: su enlace venció; revíselo en Docentes.`
            : `${vencidas[0].nombre}: superó los 14 días; reenvíelo en Docentes.`
          : `${resumenLista(vencidas.map((i) => i.nombre))}: enlaces vencidos en Docentes.`,
    });
  }

  if (pendientes.length > 0) {
    avisos.push({
      clave: 'pendientes',
      ruta: '/colegio/docentes',
      icono: 'companero',
      titulo:
        pendientes.length === 1
          ? '1 invitación de docente pendiente'
          : `${pendientes.length} invitaciones de docentes pendientes`,
      detalle:
        pendientes.length === 1
          ? `${pendientes[0].nombre} todavía no ha aceptado su correo de acceso.`
          : `${resumenLista(pendientes.map((i) => i.nombre))} aún no han aceptado su invitación.`,
    });
  }

  if (alertas.sinPractica.length > 0) {
    const lista = alertas.sinPractica;
    avisos.push({
      clave: 'sin-practica',
      ruta: '/colegio/avance',
      icono: 'uso',
      aviso: true,
      titulo:
        lista.length === 1
          ? '1 grupo sin práctica esta semana'
          : `${lista.length} grupos sin práctica esta semana`,
      detalle:
        lista.length === 1
          ? `${lista[0].nombre} (${lista[0].docente}): sin práctica en los últimos 7 días.`
          : `${resumenLista(lista.map((g) => g.nombre))}: sin práctica en los últimos 7 días.`,
    });
  }

  if (alertas.sinAutorizaciones.length > 0) {
    const lista = alertas.sinAutorizaciones;
    avisos.push({
      clave: 'sin-autorizaciones',
      ruta: '/colegio/docentes',
      icono: 'escudo',
      aviso: true,
      titulo:
        lista.length === 1
          ? '1 grupo con menos de 5 autorizaciones'
          : `${lista.length} grupos con menos de 5 autorizaciones`,
      detalle:
        lista.length === 1
          ? `${lista[0].nombre} (${lista[0].docente}): sin cifras por privacidad hasta llegar a 5.`
          : `${resumenLista(lista.map((g) => g.nombre))}: sin cifras hasta completar 5 autorizaciones.`,
    });
  }

  if (alertas.sinPlan.length > 0) {
    const lista = alertas.sinPlan;
    avisos.push({
      clave: 'sin-plan',
      ruta: '/colegio/avance',
      icono: 'calendario',
      titulo:
        lista.length === 1
          ? '1 grupo sin temas en el plan'
          : `${lista.length} grupos sin temas en el plan`,
      detalle:
        lista.length === 1
          ? `${lista[0].nombre} (${lista[0].docente}): todavía no tiene fechas ni temas en su plan.`
          : `${resumenLista(lista.map((g) => g.nombre))}: todavía no tienen temas en su plan.`,
    });
  }

  const MAX_VISIBLES = 3;
  const visibles = mostrarTodos ? avisos : avisos.slice(0, MAX_VISIBLES);
  const ocultos = Math.max(0, avisos.length - MAX_VISIBLES);

  return (
    <section className="inicio-colegio__seccion" aria-labelledby="inicio-atencion-titulo">
      <div className="inicio-colegio__cabeza">
        <h2 id="inicio-atencion-titulo">Para atender hoy</h2>
      </div>

      {avisos.length === 0 ? (
        <div className="inicio-al-dia" role="status">
          <span className="inicio-al-dia__ico" aria-hidden="true">
            <Icono nombre="guardado" tam={24} />
          </span>
          <div className="inicio-al-dia__texto">
            <strong>Todo está al día</strong>
            <p>
              No tiene planeaciones por revisar ni invitaciones vencidas, y todos los grupos activos cuentan con autorizaciones, plan y práctica esta semana.
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="inicio-atencion">
            {visibles.map((item) => (
              <TarjetaAviso key={item.clave} item={item} />
            ))}
          </div>
          {ocultos > 0 && (
            <button
              type="button"
              className="inicio-atencion__mas"
              aria-expanded={mostrarTodos}
              onClick={() => setMostrarTodos((v) => !v)}
            >
              <span>
                {mostrarTodos
                  ? 'Mostrar solo los 3 avisos principales'
                  : ocultos === 1
                    ? 'Ver el otro aviso'
                    : `Ver los otros ${ocultos} avisos`}
              </span>
              <span
                className={`inicio-atencion__flecha${mostrarTodos ? ' inicio-atencion__flecha--abierta' : ''}`}
                aria-hidden="true"
              >
                <Icono nombre="siguiente" tam={18} />
              </span>
            </button>
          )}
        </>
      )}
    </section>
  );
}

// ---------------------------------------------------------------- Resumen semanal compacto

function ResumenSemanal({ grupos, entregas }: { grupos: Cifra[]; entregas: Entrega[] | null }) {
  const t = totales(grupos);
  const porRevisar = entregas?.filter((e) => e.estado === 'por-revisar').length ?? 0;

  const partes: string[] = [];
  if (t.conCuenta > 0) {
    partes.push(`${fmt(t.semana)} de ${fmt(t.conCuenta)} niños activos esta semana`);
  } else {
    partes.push('Aún sin grupos con 5 autorizaciones');
  }
  partes.push(`${fmt(t.temasHechos)} ${t.temasHechos === 1 ? 'tema dado' : 'temas dados'}`);
  if (entregas !== null) {
    if (porRevisar > 0) {
      partes.push(porRevisar === 1 ? '1 planeación por revisar' : `${fmt(porRevisar)} planeaciones por revisar`);
    } else if (entregas.length > 0) {
      partes.push(`${fmt(entregas.length)} ${entregas.length === 1 ? 'planeación revisada' : 'planeaciones revisadas'}`);
    }
  }

  return (
    <section className="inicio-colegio__seccion" aria-labelledby="inicio-semana-titulo">
      <h2 id="inicio-semana-titulo" className="inicio-colegio__subtitulo">
        El colegio esta semana
      </h2>
      <Enlace ruta="/colegio/avance" className="inicio-resumen">
        <span className="inicio-resumen__ico" aria-hidden="true">
          <Icono nombre="uso" />
        </span>
        <span className="inicio-resumen__texto">
          <span className="inicio-resumen__cifras">{partes.join(' · ')}</span>
          <span className="meta">Ver el tablero completo en Avance</span>
        </span>
        <span className="inicio-resumen__flecha" aria-hidden="true">
          <Icono nombre="siguiente" tam={18} />
        </span>
      </Enlace>
    </section>
  );
}

// ---------------------------------------------------------------- Esqueletos de carga

function EsqueletoInicio(): ReactNode {
  return (
    <div className="inicio-esqueleto" role="status" aria-busy="true" aria-label="Cargando el resumen del colegio">
      <div className="inicio-colegio__seccion" aria-hidden="true">
        <span className="inicio-esqueleto__titulo" />
        <div className="inicio-atencion">
          <div className="inicio-esqueleto__tarjeta">
            <span className="inicio-esqueleto__linea inicio-esqueleto__linea--media" />
            <span className="inicio-esqueleto__linea inicio-esqueleto__linea--corta" />
          </div>
          <div className="inicio-esqueleto__tarjeta">
            <span className="inicio-esqueleto__linea inicio-esqueleto__linea--media" />
            <span className="inicio-esqueleto__linea inicio-esqueleto__linea--corta" />
          </div>
        </div>
      </div>

      <div className="inicio-colegio__seccion" aria-hidden="true">
        <span className="inicio-esqueleto__titulo" />
        <div className="inicio-esqueleto__resumen">
          <span className="inicio-esqueleto__cuadro" />
          <div className="inicio-esqueleto__resumen-lineas">
            <span className="inicio-esqueleto__linea inicio-esqueleto__linea--media" />
            <span className="inicio-esqueleto__linea inicio-esqueleto__linea--corta" />
          </div>
        </div>
      </div>
    </div>
  );
}
