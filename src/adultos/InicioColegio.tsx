// Inicio del coordinador o rector (/colegio): "Hoy en el colegio".
// Muestra en pocos segundos qué requiere atención hoy, 3–4 cifras semanales del colegio y los
// accesos directos en cuadrícula. Nunca muestra nombres de niños ni rankings de docentes.
import { useState, type ReactNode } from 'react';
import './inicioColegio.css';
import { Boton, Encabezado, Enlace, Panel, SeccionTarjetas, TarjetaNav, Vacio } from './base';
import { textoAccion, useCarga, useTitulo } from './comun';
import { leer } from './cuenta';
import {
  cifrasGrupos,
  estadoInvitacion,
  listarInvitaciones,
  reenviar,
  type Cifra,
  type Invitacion,
} from './datos';
import { entregasColegio, type Entrega } from './entregas';
import { Icono, type NombreIcono } from './Icono';
import { alertasDeGrupos, etiquetaGrado, totales } from './tablero/ResumenColegio';
import { Cifra as CifraGrande } from './tablero/graficos';
import { porciento } from './tablero/vivo';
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
                sinRed={sinRed}
                alCambiar={carga.recargar}
              />
              <ColegioEstaSemana grupos={carga.datos.grupos} entregas={carga.datos.entregas} />
            </>
          )}

          <SeccionIrA entregas={carga.datos.entregas} />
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
              Cuando invite a su equipo docente y cree el primer grupo, aquí verá lo que necesita su atención cada día y el avance semanal del colegio.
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

// ---------------------------------------------------------------- b) Para atender hoy

function ParaAtenderHoy({
  grupos,
  entregas,
  invitaciones,
  sinRed,
  alCambiar,
}: {
  grupos: Cifra[];
  entregas: Entrega[] | null;
  invitaciones: Invitacion[] | null;
  sinRed: boolean;
  alCambiar: () => void;
}) {
  const [reenviandoId, setReenviandoId] = useState<string | null>(null);
  const [avisoInv, setAvisoInv] = useState<{ ok: boolean; texto: string }>();
  const [mostrarTodos, setMostrarTodos] = useState(false);

  const porRevisar = entregas?.filter((e) => e.estado === 'por-revisar').length ?? 0;

  const invDocentes = (invitaciones ?? []).filter((i) => i.rol === 'docente' && !i.aceptada);
  const vencidas = invDocentes.filter((i) => estadoInvitacion(i) === 'vencida');
  const pendientes = invDocentes.filter((i) => estadoInvitacion(i) === 'pendiente');
  const reenviables = vencidas.filter((i) => !i.del_dueno);

  const alertas = alertasDeGrupos(grupos);

  const ejecutarReenvio = async (lista: Invitacion[]) => {
    if (!lista.length) return;
    setReenviandoId(lista.length === 1 ? lista[0].id : 'todas');
    setAvisoInv(undefined);
    try {
      for (const inv of lista) {
        await reenviar(inv);
      }
      setAvisoInv({
        ok: true,
        texto:
          lista.length === 1
            ? `Invitación reenviada por correo a ${lista[0].nombre}.`
            : `Se reenviaron ${lista.length} invitaciones por correo.`,
      });
      alCambiar();
    } catch (falla) {
      setAvisoInv({ ok: false, texto: textoAccion(falla) });
    } finally {
      setReenviandoId(null);
    }
  };

  // Avisos ordenados por importancia (se muestran máximo 3 por defecto).
  const avisos: { clave: string; nodo: ReactNode }[] = [];

  if (porRevisar > 0) {
    avisos.push({
      clave: 'por-revisar',
      nodo: (
        <article key="por-revisar" className="inicio-accion inicio-accion--prioritaria">
          <div className="inicio-accion__arriba">
            <Enlace ruta="/colegio/planeaciones" className="inicio-accion__info inicio-accion__fila-enlace">
              <span className="inicio-accion__ico" aria-hidden="true">
                <Icono nombre="planear" />
              </span>
              <span className="inicio-accion__texto">
                <span className="inicio-accion__titulo">
                  {porRevisar === 1 ? '1 planeación por revisar' : `${porRevisar} planeaciones por revisar`}
                </span>
                <span className="meta">
                  {porRevisar === 1
                    ? 'Un docente entregó su planeación y espera su revisión.'
                    : 'Hay entregas de sus docentes esperando su revisión.'}
                </span>
              </span>
              <span className="inicio-accion__flecha" aria-hidden="true">
                <Icono nombre="siguiente" tam={18} />
              </span>
            </Enlace>
            <div className="inicio-accion__botones inicio-accion__botones--solo-pc">
              <Boton variante="primario" icono="planear" ruta="/colegio/planeaciones">
                Revisar
              </Boton>
            </div>
          </div>
        </article>
      ),
    });
  }

  if (vencidas.length > 0) {
    const tieneDosBotones = reenviables.length > 0;
    avisos.push({
      clave: 'vencidas',
      nodo: (
        <article
          key="vencidas"
          className={`inicio-accion${tieneDosBotones ? ' inicio-accion--botones-abajo' : ''}`}
        >
          <div className="inicio-accion__arriba">
            <Enlace ruta="/colegio/docentes" className="inicio-accion__info inicio-accion__fila-enlace">
              <span className="inicio-accion__ico inicio-accion__ico--aviso" aria-hidden="true">
                <Icono nombre="buzon" />
              </span>
              <span className="inicio-accion__texto">
                <span className="inicio-accion__titulo">
                  {vencidas.length === 1
                    ? '1 invitación de docente vencida'
                    : `${vencidas.length} invitaciones de docentes vencidas`}
                </span>
                <span className="meta">
                  {vencidas.length === 1
                    ? vencidas[0].del_dueno
                      ? `El enlace de ${vencidas[0].nombre} (${vencidas[0].correo}) venció y lo envió administración, así que puede pedir que lo renueven.`
                      : `El enlace de ${vencidas[0].nombre} (${vencidas[0].correo}) superó los 14 días, así que puede reenviarlo ahora mismo.`
                    : 'Estos enlaces superaron los 14 días y conviene reenviarlos para que puedan entrar.'}
                </span>
              </span>
              <span className="inicio-accion__flecha" aria-hidden="true">
                <Icono nombre="siguiente" tam={18} />
              </span>
            </Enlace>
            <div
              className={`inicio-accion__botones${!tieneDosBotones ? ' inicio-accion__botones--solo-pc' : ' inicio-accion__botones--con-reenvio'}`}
            >
              {reenviables.length > 0 && (
                <Boton
                  variante="primario"
                  icono="buzon"
                  disabled={sinRed || reenviandoId !== null}
                  onClick={() => void ejecutarReenvio(reenviables)}
                >
                  {reenviandoId
                    ? 'Reenviando…'
                    : reenviables.length === 1
                      ? 'Reenviar'
                      : 'Reenviar todas'}
                </Boton>
              )}
              <span className="inicio-accion__solo-pc">
                <Boton variante="secundario" ruta="/colegio/docentes">
                  Ir a Docentes
                </Boton>
              </span>
            </div>
          </div>
          {avisoInv && (
            <p
              className={`inicio-accion__aviso mensaje ${avisoInv.ok ? 'mensaje--ok' : 'mensaje--error'}`}
              role={avisoInv.ok ? 'status' : 'alert'}
            >
              {avisoInv.texto}
            </p>
          )}
          {vencidas.length > 1 && (
            <details className="inicio-desplegable">
              <summary className="inicio-desplegable__resumen">
                <span>Ver las {vencidas.length} invitaciones vencidas</span>
                <span className="inicio-desplegable__flecha" aria-hidden="true">
                  <Icono nombre="siguiente" tam={18} />
                </span>
              </summary>
              <ul className="inicio-desplegable__lista">
                {vencidas.map((inv) => (
                  <li key={inv.id} className="inicio-desplegable__item">
                    <span className="inicio-desplegable__item-texto">
                      <strong>{inv.nombre}</strong>
                      <span className="meta">
                        {inv.correo}
                        {inv.del_dueno ? ' · enviada por administración' : ''}
                      </span>
                    </span>
                    {!inv.del_dueno && (
                      <Boton
                        variante="secundario"
                        disabled={sinRed || reenviandoId !== null}
                        onClick={() => void ejecutarReenvio([inv])}
                      >
                        {reenviandoId === inv.id ? 'Reenviando…' : 'Reenviar'}
                      </Boton>
                    )}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </article>
      ),
    });
  }

  if (pendientes.length > 0) {
    avisos.push({
      clave: 'pendientes',
      nodo: (
        <article key="pendientes" className="inicio-accion">
          <div className="inicio-accion__arriba">
            <Enlace ruta="/colegio/docentes" className="inicio-accion__info inicio-accion__fila-enlace">
              <span className="inicio-accion__ico" aria-hidden="true">
                <Icono nombre="companero" />
              </span>
              <span className="inicio-accion__texto">
                <span className="inicio-accion__titulo">
                  {pendientes.length === 1
                    ? '1 invitación de docente pendiente'
                    : `${pendientes.length} invitaciones de docentes pendientes`}
                </span>
                <span className="meta">
                  {pendientes.length === 1
                    ? `${pendientes[0].nombre} todavía no ha aceptado el correo de acceso.`
                    : 'Estos docentes todavía no han aceptado su correo de invitación.'}
                </span>
              </span>
              <span className="inicio-accion__flecha" aria-hidden="true">
                <Icono nombre="siguiente" tam={18} />
              </span>
            </Enlace>
            <div className="inicio-accion__botones inicio-accion__botones--solo-pc">
              <Boton variante="secundario" icono="grupos" ruta="/colegio/docentes">
                Ir a Docentes
              </Boton>
            </div>
          </div>
          {pendientes.length > 1 && (
            <details className="inicio-desplegable">
              <summary className="inicio-desplegable__resumen">
                <span>Ver invitaciones pendientes ({pendientes.length})</span>
                <span className="inicio-desplegable__flecha" aria-hidden="true">
                  <Icono nombre="siguiente" tam={18} />
                </span>
              </summary>
              <ul className="inicio-desplegable__lista">
                {pendientes.map((inv) => (
                  <li key={inv.id} className="inicio-desplegable__item">
                    <span className="inicio-desplegable__item-texto">
                      <strong>{inv.nombre}</strong>
                      <span className="meta">{inv.correo}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </article>
      ),
    });
  }

  if (alertas.sinPractica.length > 0) {
    avisos.push({
      clave: 'sin-practica',
      nodo: (
        <TarjetaGruposAlerta
          key="sin-practica"
          icono="uso"
          aviso
          titulo={
            alertas.sinPractica.length === 1
              ? '1 grupo sin práctica esta semana'
              : `${alertas.sinPractica.length} grupos sin práctica esta semana`
          }
          detalle="Ningún niño con cuenta registró práctica en los últimos 7 días."
          grupos={alertas.sinPractica}
          etiquetaBoton="Ver avance"
          ruta="/colegio/avance"
        />
      ),
    });
  }

  if (alertas.sinAutorizaciones.length > 0) {
    avisos.push({
      clave: 'sin-autorizaciones',
      nodo: (
        <TarjetaGruposAlerta
          key="sin-autorizaciones"
          icono="escudo"
          aviso
          titulo={
            alertas.sinAutorizaciones.length === 1
              ? '1 grupo con menos de 5 autorizaciones'
              : `${alertas.sinAutorizaciones.length} grupos con menos de 5 autorizaciones`
          }
          detalle="Por privacidad no se muestran cifras hasta completar al menos 5 autorizaciones firmadas."
          grupos={alertas.sinAutorizaciones}
          etiquetaBoton="Ver en Docentes"
          ruta="/colegio/docentes"
        />
      ),
    });
  }

  if (alertas.sinPlan.length > 0) {
    avisos.push({
      clave: 'sin-plan',
      nodo: (
        <TarjetaGruposAlerta
          key="sin-plan"
          icono="calendario"
          titulo={
            alertas.sinPlan.length === 1
              ? '1 grupo sin temas en el plan'
              : `${alertas.sinPlan.length} grupos sin temas en el plan`
          }
          detalle="Todavía no tienen fechas ni temas registrados en el plan del grupo."
          grupos={alertas.sinPlan}
          etiquetaBoton="Ver avance"
          ruta="/colegio/avance"
        />
      ),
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
          <div className="inicio-atencion">{visibles.map((a) => a.nodo)}</div>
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

function TarjetaGruposAlerta({
  icono,
  aviso,
  titulo,
  detalle,
  grupos,
  etiquetaBoton,
  ruta,
}: {
  icono: NombreIcono;
  aviso?: boolean;
  titulo: string;
  detalle: string;
  grupos: Cifra[];
  etiquetaBoton: string;
  ruta: string;
}) {
  return (
    <article className="inicio-accion">
      <div className="inicio-accion__arriba">
        <Enlace ruta={ruta} className="inicio-accion__info inicio-accion__fila-enlace">
          <span
            className={aviso ? 'inicio-accion__ico inicio-accion__ico--aviso' : 'inicio-accion__ico'}
            aria-hidden="true"
          >
            <Icono nombre={icono} />
          </span>
          <span className="inicio-accion__texto">
            <span className="inicio-accion__titulo">{titulo}</span>
            <span className="meta">{detalle}</span>
          </span>
          <span className="inicio-accion__flecha" aria-hidden="true">
            <Icono nombre="siguiente" tam={18} />
          </span>
        </Enlace>
        <div className="inicio-accion__botones inicio-accion__botones--solo-pc">
          <Boton variante="secundario" ruta={ruta}>
            {etiquetaBoton}
          </Boton>
        </div>
      </div>
      <details className="inicio-desplegable">
        <summary className="inicio-desplegable__resumen">
          <span>{grupos.length === 1 ? 'Ver el grupo y su docente' : `Ver los ${grupos.length} grupos`}</span>
          <span className="inicio-desplegable__flecha" aria-hidden="true">
            <Icono nombre="siguiente" tam={18} />
          </span>
        </summary>
        <ul className="inicio-desplegable__lista">
          {grupos.map((g) => (
            <li key={g.grupo_id} className="inicio-desplegable__item">
              <span className="inicio-desplegable__item-texto">
                <strong>
                  {g.nombre} · {etiquetaGrado(g.grado)}
                </strong>
                <span className="meta">Docente: {g.docente}</span>
              </span>
            </li>
          ))}
        </ul>
      </details>
    </article>
  );
}

// ---------------------------------------------------------------- c) El colegio esta semana

function ColegioEstaSemana({ grupos, entregas }: { grupos: Cifra[]; entregas: Entrega[] | null }) {
  const t = totales(grupos);
  const porRevisar = entregas?.filter((e) => e.estado === 'por-revisar').length ?? 0;
  return (
    <section className="inicio-colegio__seccion" aria-labelledby="inicio-semana-titulo">
      <div className="inicio-colegio__cabeza inicio-colegio__cabeza--semana">
        <h2 id="inicio-semana-titulo">El colegio esta semana</h2>
        <Enlace ruta="/colegio/avance" className="inicio-colegio__enlace">
          Ver tablero completo
          <Icono nombre="siguiente" tam={18} />
        </Enlace>
      </div>
      <div className={entregas ? 'inicio-cifras' : 'inicio-cifras inicio-cifras--tres'}>
        <CifraGrande
          icono="grupos"
          valor={fmt(t.semana)}
          de={`de ${fmt(t.conCuenta)}`}
          etiqueta="Activos esta semana"
          nota={t.conCuenta ? porciento(t.semana, t.conCuenta) : 'Aún sin grupos con 5 autorizados'}
        />
        <CifraGrande icono="estrella" valor={fmt(t.misiones)} etiqueta="Misiones completadas" />
        <CifraGrande
          icono="planear"
          valor={fmt(t.temasHechos)}
          etiqueta="Temas dados"
          nota={t.temasEnCurso ? `${t.temasEnCurso} en curso` : undefined}
        />
        {entregas && (
          <CifraGrande
            icono="documento"
            valor={fmt(entregas.length)}
            etiqueta="Planeaciones entregadas"
            nota={porRevisar ? `${porRevisar} por revisar` : 'Todas revisadas'}
          />
        )}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- d) Ir a

function SeccionIrA({ entregas }: { entregas: Entrega[] | null }) {
  const porRevisar = entregas?.filter((e) => e.estado === 'por-revisar').length ?? 0;
  return (
    <div className="inicio-ir-a">
      <SeccionTarjetas titulo="Ir a">
        <TarjetaNav
          ruta="/colegio/avance"
          ilustracion="informe"
          icono="uso"
          titulo="Avance"
          detalle="Tablero por grado, Excel e impresión"
        />
        <TarjetaNav
          ruta="/colegio/docentes"
          ilustracion="grupo"
          icono="grupos"
          titulo="Docentes"
          detalle="Equipo, invitaciones y grupos"
        />
        <TarjetaNav
          ruta="/colegio/planeaciones"
          ilustracion="planear"
          icono="planear"
          titulo="Planeaciones"
          cifra={porRevisar > 0 ? `${porRevisar} por revisar` : undefined}
          detalle="Entregas de sus docentes"
        />
        <TarjetaNav
          ruta="/colegio/cierre"
          ilustracion="mi-mes"
          icono="cierre"
          titulo="Cierre"
          detalle="Cierre del año escolar"
        />
        <TarjetaNav
          ruta="/colegio/cuenta"
          ilustracion="cuenta"
          icono="cuenta"
          titulo="Cuenta"
          detalle="Sesión e identidad del colegio"
        />
      </SeccionTarjetas>
    </div>
  );
}

// ---------------------------------------------------------------- Esqueletos de carga

function EsqueletoInicio() {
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
        <div className="inicio-cifras">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="inicio-esqueleto__cifra">
              <span className="inicio-esqueleto__cuadro" />
              <span className="inicio-esqueleto__linea inicio-esqueleto__linea--alta" />
              <span className="inicio-esqueleto__linea inicio-esqueleto__linea--media" />
            </div>
          ))}
        </div>
      </div>

      <div className="inicio-colegio__seccion inicio-ir-a" aria-hidden="true">
        <span className="inicio-esqueleto__titulo" />
        <div className="tarjetas-rejilla">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="inicio-esqueleto__nav">
              <span className="inicio-esqueleto__cuadro inicio-esqueleto__cuadro--grande" />
              <span className="inicio-esqueleto__linea inicio-esqueleto__linea--corta" />
              <span className="inicio-esqueleto__linea inicio-esqueleto__linea--media" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
