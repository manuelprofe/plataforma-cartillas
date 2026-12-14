// Componentes de aula multigrado (Escuela Nueva):
// - ControlMultigrado: control discreto (<details>) para activar y elegir grados adicionales del grupo.
// - ClaseMultigradoHoy: secciones plegables por grado dentro de la misma clase en Hoy.
// - PlanearMultigrado: secciones plegables por grado dentro de la misma clase en Planear.
import { useMemo, useState } from 'react';
import './multigrado.css';
import { Boton, Farol, Panel } from './base';
import { Cargado, useCarga } from './comun';
import { cargarGrupos, cartillaDeGrupo, hoyCo, type GrupoDoc } from './docente';
import { fechaCorta } from './docenteComun';
import { Icono } from './Icono';
import { cargarPlan, diaDeClase, farolClase, proximaClase, type PlanTema } from './planGrupo';
import { elegirCartillaMateriales, indiceDe, type EntradaTema } from '../materiales/datos';
import { cargarPensum, nombreUnidad, porPeriodo, type Pensum, type Unidad } from '../pensum/datos';
import { navegar } from '../navegacion';
import {
  alternarGradoAdicional,
  cartillaParaGrado,
  esMultigrado,
  etiquetaGrado,
  etiquetaGradoCorta,
  GRADOS_MULTIGRADO,
  gradosDelGrupo,
  guardarGradosAdicionales,
  normalizarGrado,
  useEstadoGrados,
  useGradosGrupo,
  useMapaMultigrado,
  type GradoMultigrado,
} from './gradosGrupo';

const rutaTemaPensum = (cartilla: string, unidad: string) =>
  `/docente/planear/tema/${encodeURIComponent(cartilla)}/${encodeURIComponent(unidad)}`;
const rutaPlanTema = (temaId: string) => `/docente/planear/${encodeURIComponent(temaId)}`;

function periodoActualCo(): number {
  const [, mesStr, diaStr] = hoyCo().split('-');
  const mmdd = Number(mesStr) * 100 + Number(diaStr);
  if (mmdd <= 415) return 1;
  if (mmdd <= 620) return 2;
  if (mmdd <= 915) return 3;
  return 4;
}

function resumenTemas(temas: string[]): string {
  const texto = temas.join(', ');
  return texto.length > 105 ? `${texto.slice(0, 102).trimEnd()}…` : texto;
}

const fechasPlan = (p: PlanTema | undefined) =>
  p?.clase1 || p?.clase2
    ? [p.clase1 && `Clase 1: ${fechaCorta(p.clase1)}`, p.clase2 && `Clase 2: ${fechaCorta(p.clase2)}`]
        .filter(Boolean)
        .join(' · ')
    : 'Sin fechas';

// ---------------------------------------------------------------- Control discreto de grados adicionales

export function ControlMultigrado({
  grupo,
  compacto = false,
}: {
  grupo: GrupoDoc;
  compacto?: boolean;
}) {
  const { gradoBase, adicionales, grados, esMulti } = useGradosGrupo(grupo);
  const estadoSync = useEstadoGrados();

  return (
    <details className={compacto ? 'multi-control multi-control--compacto' : 'multi-control'}>
      <summary className="multi-control__resumen">
        <span className="multi-control__titulo">
          <Icono nombre="siguiente" tam={18} />
          <span>Aula multigrado</span>
        </span>
        {esMulti ? (
          <span className="multi-insignia">{grados.length} grados activos</span>
        ) : (
          <span className="meta">Agregar grados adicionales</span>
        )}
      </summary>

      <div className="multi-control__cuerpo">
        <p className="meta">
          {estadoSync.modo === 'local'
            ? 'Si usted atiende dos o más grados en el mismo salón (aula multigrado o Escuela Nueva), marque aquí los grados adicionales para ver los temas de cada grado en Hoy y en Planear mientras la asistencia y las notas siguen por niño; mientras la nube no responde, esta selección queda respaldada en este aparato.'
            : estadoSync.modo === 'sin-red' || estadoSync.porSubir > 0
              ? 'Si usted atiende dos o más grados en el mismo salón (aula multigrado o Escuela Nueva), marque aquí los grados adicionales para ver los temas de cada grado en Hoy y en Planear mientras la asistencia y las notas siguen por niño; los cambios hechos sin señal subirán solos al volver internet.'
              : 'Si usted atiende dos o más grados en el mismo salón (aula multigrado o Escuela Nueva), marque aquí los grados adicionales para ver los temas de cada grado en Hoy y en Planear mientras la asistencia y las notas siguen por niño; esta configuración se guarda en la nube para el grupo y también funciona sin señal.'}
        </p>
        <div
          className="multi-grados-grid"
          role="group"
          aria-label={`Grados adicionales del grupo ${grupo.nombre}`}
        >
          {GRADOS_MULTIGRADO.map((g) => {
            const esPrincipal = g === gradoBase;
            const activo = esPrincipal || adicionales.includes(g);
            return (
              <button
                key={g}
                type="button"
                className={`multi-grado-btn${esPrincipal ? ' multi-grado-btn--base' : ''}`}
                aria-pressed={activo}
                disabled={esPrincipal}
                onClick={() => alternarGradoAdicional(grupo.id, g, grupo.grado)}
              >
                {activo && <Icono nombre="marca" tam={18} />}
                <span>
                  {etiquetaGradoCorta(g)}
                  {esPrincipal ? ' · Principal' : ''}
                </span>
              </button>
            );
          })}
        </div>
        {esMulti && (
          <div>
            <Boton
              variante="secundario"
              onClick={() => guardarGradosAdicionales(grupo.id, [], grupo.grado)}
            >
              Dejar solo {etiquetaGrado(grupo.grado)}
            </Boton>
          </div>
        )}
      </div>
    </details>
  );
}

// ---------------------------------------------------------------- Carga de temas por grado

interface DatosGradoClase {
  grado: GradoMultigrado;
  esPrincipal: boolean;
  cartillaId: string;
  materia: string;
  temaListo: EntradaTema | null;
  temasListos: EntradaTema[];
  proxima: ReturnType<typeof proximaClase>;
  plan: PlanTema[];
  fila: PlanTema | undefined;
  pensum: Pensum | null;
}

async function cargarDatosPorGrado(
  grupo: GrupoDoc,
  grados: GradoMultigrado[],
): Promise<DatosGradoClase[]> {
  const cartillaBase = cartillaDeGrupo(grupo);
  const gradoBase = normalizarGrado(grupo.grado);
  return Promise.all(
    grados.map(async (grado) => {
      const cartillaId = cartillaParaGrado(cartillaBase, grado);
      const [indice, plan, pensum] = await Promise.all([
        indiceDe(cartillaId).catch(() => null),
        cargarPlan(grupo.id, cartillaId).catch(() => [] as PlanTema[]),
        cargarPensum(cartillaId).catch(() => null),
      ]);
      const temasListos = (indice?.temas ?? []).filter((t) => t.estado === 'listo');
      const proxima = proximaClase(plan);
      const temaListo =
        (proxima && temasListos.find((t) => t.id === proxima.tema)) || temasListos[0] || null;
      const materia =
        pensum?.materia ??
        (cartillaId.startsWith('matematicas')
          ? 'Matemáticas'
          : cartillaId.startsWith('espanol')
            ? 'Español'
            : 'Inglés');
      return {
        grado,
        esPrincipal: grado === gradoBase,
        cartillaId,
        materia,
        temaListo,
        temasListos,
        proxima: proxima && temaListo && proxima.tema === temaListo.id ? proxima : null,
        plan,
        fila: temaListo ? plan.find((p) => p.tema_id === temaListo.id) : undefined,
        pensum,
      };
    }),
  );
}

function unidadesDelPeriodo(pensum: Pensum | null, periodo: number): Unidad[] {
  if (!pensum) return [];
  const periodos = porPeriodo(pensum);
  const encontrado = periodos.find((p) => p.numero === periodo) ?? periodos[0];
  return encontrado?.unidades ?? [];
}

// ---------------------------------------------------------------- Multigrado en Hoy (PanelHoy.tsx)

export function ClaseMultigradoHoy({
  grupo,
  grados,
  onProyectarBase,
  onMarcarClaseDada,
  marcandoClase,
  sinRed,
  avisoClase,
  onDeshacerClase,
}: {
  grupo: GrupoDoc;
  grados: GradoMultigrado[];
  onProyectarBase: () => void;
  onMarcarClaseDada?: () => void;
  marcandoClase?: boolean;
  sinRed: boolean;
  avisoClase?: { texto: string; anterior?: PlanTema; error?: boolean } | null;
  onDeshacerClase?: (anterior: PlanTema) => void;
}) {
  const periodoHoy = useMemo(periodoActualCo, []);
  const clave = `multi-hoy-${grupo.id}-${cartillaDeGrupo(grupo)}-${grados.join(',')}`;
  const carga = useCarga(() => cargarDatosPorGrado(grupo, grados), clave);

  return (
    <div className="multi-bloque">
      <p className="sec">
        Este grupo trabaja como aula multigrado, así que aquí tiene los temas de cada grado dentro de la misma clase mientras la asistencia y las notas siguen por niño.
      </p>

      <Cargado carga={carga}>
        {(lista) => (
          <div className="multi-secciones">
            {lista.map((item, idx) => {
              const unidades = unidadesDelPeriodo(item.pensum, periodoHoy);
              const resumenCabeza = item.temaListo
                ? item.temaListo.nombre
                : unidades[0]
                  ? nombreUnidad(unidades[0])
                  : item.materia;

              return (
                <details
                  key={item.grado}
                  className="multi-seccion"
                  open={idx === 0}
                >
                  <summary className="multi-seccion__cabeza">
                    <span className="multi-seccion__izq">
                      <Icono nombre="siguiente" tam={18} />
                      <span className="multi-seccion__titulos">
                        <strong>
                          {etiquetaGrado(item.grado)}
                          {item.esPrincipal ? ' · Principal' : ''}
                        </strong>
                        <span className="meta">
                          {item.materia} · {resumenCabeza}
                        </span>
                      </span>
                    </span>
                    {item.temaListo && (
                      <span className="faroles" aria-label={`Estado de clase en ${etiquetaGrado(item.grado)}`}>
                        <Farol estado={farolClase(item.fila, 1)} de="Clase 1" />
                        <Farol estado={farolClase(item.fila, 2)} de="Clase 2" />
                      </span>
                    )}
                  </summary>

                  <div className="multi-seccion__cuerpo">
                    {item.temaListo && (
                      <div className="multi-tema-destacado">
                        {item.proxima && (
                          <p className="proxima-clase">
                            <strong>
                              {diaDeClase(item.proxima.fecha)} · Clase {item.proxima.clase}
                            </strong>
                            {item.proxima.atrasada && (
                              <span className="meta"> · aún sin marcar como dada</span>
                            )}
                          </p>
                        )}
                        <p className="multi-tema-destacado__nombre">{item.temaListo.nombre}</p>
                        <p className="meta">
                          {item.materia} · {item.temaListo.titulo}
                        </p>
                        <div className="hoy-botones-par">
                          {item.esPrincipal ? (
                            <Boton variante="primario" icono="proyectar" onClick={onProyectarBase}>
                              Proyectar clase
                            </Boton>
                          ) : (
                            <Boton
                              variante="primario"
                              icono="proyectar"
                              onClick={() => {
                                elegirCartillaMateriales(item.cartillaId);
                                navegar(`/proyectar/${encodeURIComponent(item.temaListo!.id)}`);
                              }}
                            >
                              Proyectar {item.temaListo.nombre.toLowerCase()}
                            </Boton>
                          )}
                          <Boton
                            icono="planear"
                            onClick={() => {
                              elegirCartillaMateriales(item.cartillaId);
                              navegar(rutaPlanTema(item.temaListo!.id));
                            }}
                          >
                            Ver el planeador
                          </Boton>
                          {item.esPrincipal && onMarcarClaseDada && item.fila?.estado !== 'hecho' && (
                            <Boton
                              icono="marca"
                              disabled={marcandoClase}
                              onClick={onMarcarClaseDada}
                            >
                              {marcandoClase ? 'Guardando…' : 'Marcar clase dada'}
                            </Boton>
                          )}
                        </div>
                        {item.esPrincipal && sinRed && !avisoClase && item.fila?.estado !== 'hecho' && (
                          <p className="meta">
                            Sin conexión: podrá marcar esta clase como dada cuando vuelva la señal.
                          </p>
                        )}
                        {item.esPrincipal && avisoClase && (
                          <p
                            className={`mensaje ${avisoClase.error ? 'mensaje--error' : 'mensaje--ok'}`}
                            role={avisoClase.error ? 'alert' : 'status'}
                          >
                            {avisoClase.texto}{' '}
                            {avisoClase.anterior && !sinRed && onDeshacerClase && (
                              <Boton variante="texto" onClick={() => onDeshacerClase(avisoClase.anterior!)}>
                                Deshacer
                              </Boton>
                            )}
                          </p>
                        )}
                      </div>
                    )}

                    {unidades.length > 0 ? (
                      <div className="multi-unidades">
                        <p className="meta">
                          <strong>Temas del periodo {periodoHoy} ({etiquetaGrado(item.grado)}):</strong>
                        </p>
                        <ul className="multi-unidades__lista">
                          {unidades.map((u) => (
                            <li key={u.id}>
                              <button
                                type="button"
                                className="multi-tema-fila"
                                onClick={() => navegar(rutaTemaPensum(item.cartillaId, u.id))}
                              >
                                <span className="multi-tema-fila__texto">
                                  <strong>{u.eje ? u.titulo : nombreUnidad(u)}</strong>
                                  <span className="meta">{resumenTemas(u.temas)}</span>
                                </span>
                                <Icono nombre="siguiente" tam={18} />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      !item.temaListo && (
                        <p className="meta">
                          No se pudieron cargar los temas de {etiquetaGrado(item.grado)} en este momento, así que revise su conexión o ábralos desde Planear.
                        </p>
                      )
                    )}
                  </div>
                </details>
              );
            })}
          </div>
        )}
      </Cargado>

      <ControlMultigrado grupo={grupo} compacto />
    </div>
  );
}

// ---------------------------------------------------------------- Multigrado en Planear (Materiales.tsx)

export function PlanearMultigrado() {
  const mapaMulti = useMapaMultigrado();
  const gruposCarga = useCarga(cargarGrupos, 'grupos-planear-multi');
  const [grupoSelId, setGrupoSelId] = useState<string | null>(null);
  const [periodoSel, setPeriodoSel] = useState<number>(periodoActualCo);

  const gruposMulti = useMemo(
    () => (gruposCarga.datos ?? []).filter((g) => esMultigrado(g, mapaMulti)),
    [gruposCarga.datos, mapaMulti],
  );

  const grupoActivo = useMemo(
    () => gruposMulti.find((g) => g.id === grupoSelId) ?? gruposMulti[0] ?? null,
    [gruposMulti, grupoSelId],
  );

  const grados = useMemo(
    () => (grupoActivo ? gradosDelGrupo(grupoActivo, mapaMulti) : []),
    [grupoActivo, mapaMulti],
  );

  const claveDatos = grupoActivo
    ? `multi-planear-${grupoActivo.id}-${cartillaDeGrupo(grupoActivo)}-${grados.join(',')}`
    : 'multi-planear-ninguno';

  const datosCarga = useCarga(
    () => (grupoActivo ? cargarDatosPorGrado(grupoActivo, grados) : Promise.resolve([] as DatosGradoClase[])),
    claveDatos,
  );

  // Si el docente no tiene grupos multigrado, Planear se ve exactamente igual que hoy.
  if (!grupoActivo || grados.length < 2) return null;

  return (
    <Panel
      titulo={`Aula multigrado · ${grupoActivo.nombre}`}
      fin={<span className="multi-insignia">{grados.length} grados</span>}
    >
      <p className="sec">
        Organice en la misma clase los temas de cada grado de {grupoActivo.nombre} usando las secciones plegables, mientras la asistencia y las notas del salón siguen por niño.
      </p>

      {gruposMulti.length > 1 && (
        <div className="multi-barra-chips" role="group" aria-label="Elegir grupo multigrado">
          {gruposMulti.map((g) => (
            <button
              key={g.id}
              type="button"
              className="multi-chip"
              aria-pressed={grupoActivo.id === g.id}
              onClick={() => setGrupoSelId(g.id)}
            >
              {g.nombre}
            </button>
          ))}
        </div>
      )}

      <div className="multi-barra-chips" role="tablist" aria-label="Periodo para aula multigrado">
        {[1, 2, 3, 4].map((num) => (
          <button
            key={num}
            type="button"
            role="tab"
            aria-selected={periodoSel === num}
            className={`multi-chip${periodoSel === num ? ' multi-chip--activo' : ''}`}
            onClick={() => setPeriodoSel(num)}
          >
            Periodo {num}
          </button>
        ))}
      </div>

      <Cargado carga={datosCarga}>
        {(lista) => (
          <div className="multi-secciones">
            {lista.map((item, idx) => {
              const unidades = unidadesDelPeriodo(item.pensum, periodoSel);
              return (
                <details
                  key={item.grado}
                  className="multi-seccion"
                  open={idx === 0}
                >
                  <summary className="multi-seccion__cabeza">
                    <span className="multi-seccion__izq">
                      <Icono nombre="siguiente" tam={18} />
                      <span className="multi-seccion__titulos">
                        <strong>
                          {etiquetaGrado(item.grado)}
                          {item.esPrincipal ? ' · Principal' : ''}
                        </strong>
                        <span className="meta">
                          {item.materia} · {unidades.length}{' '}
                          {unidades.length === 1 ? 'unidad' : 'unidades'} en periodo {periodoSel}
                        </span>
                      </span>
                    </span>
                  </summary>

                  <div className="multi-seccion__cuerpo">
                    {item.temasListos.length > 0 && (
                      <div className="multi-unidades">
                        <p className="meta">
                          <strong>Temas con láminas y planeador listo:</strong>
                        </p>
                        <ul className="multi-unidades__lista">
                          {item.temasListos.map((t) => {
                            const filaPlan = item.plan.find((p) => p.tema_id === t.id);
                            return (
                              <li key={t.id}>
                                <button
                                  type="button"
                                  className="multi-tema-fila"
                                  onClick={() => {
                                    elegirCartillaMateriales(item.cartillaId);
                                    navegar(rutaPlanTema(t.id));
                                  }}
                                >
                                  <span className="multi-tema-fila__texto">
                                    <strong>{t.nombre}</strong>
                                    <span className="meta">
                                      {filaPlan?.estado === 'hecho'
                                        ? `Hecho · ${fechasPlan(filaPlan)}`
                                        : fechasPlan(filaPlan)}
                                    </span>
                                  </span>
                                  <span className="multi-tema-fila__fin">
                                    <span className="faroles">
                                      <Farol estado={farolClase(filaPlan, 1)} de="Clase 1" />
                                      <Farol estado={farolClase(filaPlan, 2)} de="Clase 2" />
                                    </span>
                                    <Icono nombre="siguiente" tam={18} />
                                  </span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}

                    {unidades.length > 0 ? (
                      <div className="multi-unidades">
                        <p className="meta">
                          <strong>Unidades del pensum · Periodo {periodoSel}:</strong>
                        </p>
                        <ul className="multi-unidades__lista">
                          {unidades.map((u) => (
                            <li key={u.id}>
                              <button
                                type="button"
                                className="multi-tema-fila"
                                onClick={() => navegar(rutaTemaPensum(item.cartillaId, u.id))}
                              >
                                <span className="multi-tema-fila__texto">
                                  <strong>{u.eje ? u.titulo : nombreUnidad(u)}</strong>
                                  <span className="meta">{resumenTemas(u.temas)}</span>
                                </span>
                                <Icono nombre="siguiente" tam={18} />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <p className="meta">
                        No hay unidades registradas para {etiquetaGrado(item.grado)} en el periodo {periodoSel}.
                      </p>
                    )}
                  </div>
                </details>
              );
            })}
          </div>
        )}
      </Cargado>

      <ControlMultigrado grupo={grupoActivo} compacto />
    </Panel>
  );
}
