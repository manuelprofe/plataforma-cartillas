// Docente: Planear y Materiales del tema (esqueleto §2.2). Todo sale del paquete de la cartilla
// (src/materiales); no hay datos de niños, así que estas pantallas no llevan cortina.
// El plan por grupo (fechas de la clase 1 y 2 y su estado) vive en FechasPlan.tsx.
import { useEffect, useState, type FormEvent } from 'react';
import { Boton, claveMateria, Encabezado, Fila, MATERIAS_INFO, Panel, Vacio, Widget } from './base';
import { Cargado, useCarga, useTitulo } from './comun';
import { hoyCo } from './docente';
import { Icono } from './Icono';
import { cargarIndice, cargarMaterial, cargarTema, cartillaMateriales, elegirCartillaMateriales, indiceDe, RANURAS, type EntradaTema, type Indice, type Material } from '../materiales/datos';
import { navegar } from '../navegacion';
import { armarConTema, MisPlaneaciones, RUTA_ARMAR } from '../armador/Armador';
import { abrirFichasConTema, RUTA_FICHAS } from '../armador/fichas/ruta';
import { idHojaActividad, PLANTILLAS_ACTIVIDAD } from '../armador/hojaActividad';
import { cargarCatalogo, cargarJuegosUnidad, cargarPensum, elegirPensum, MATERIAS, nombreCartilla, nombreUnidad, porPeriodo, usePensumElegido } from '../pensum/datos';
import { UnidadVista } from '../pensum/PaginaPensum';
import { Faroles, FechasDelTema, usePlanes } from './FechasPlan';
import { PlanearMultigrado } from './Multigrado';
import { CuerpoMaterial, MaterialHueco, MaterialPantalla } from '../materiales/Material';

const rutaTema = (t: string, id = '') => `/docente/temas/${encodeURIComponent(t)}${id ? `/${encodeURIComponent(id)}` : ''}`;
const rutaPlan = (t: string) => `/docente/planear/${encodeURIComponent(t)}`;

/** "Clase 1: mirar y jugar" desde el título del planeador (el texto viene del .md). */
const nombreClase = (m: Material) => m.titulo;

// ---------------------------------------------------------------- Antes de entrar al salón (localStorage)

const CLAVE_ANTES_SALON = 'cuaderno.docente.antes_salon.v1';

interface ItemAntesSalon {
  id: string;
  texto: string;
  hecho: boolean;
  propio?: boolean;
}

type MapaAntesSalon = Record<string, ItemAntesSalon[]>;

function leerMapaAntesSalon(): MapaAntesSalon {
  try {
    const crudo = localStorage.getItem(CLAVE_ANTES_SALON);
    if (!crudo) return {};
    const parsed = JSON.parse(crudo) as MapaAntesSalon;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function guardarListaAntesSalon(clave: string, items: ItemAntesSalon[]): void {
  try {
    const mapa = leerMapaAntesSalon();
    mapa[clave] = items;
    localStorage.setItem(CLAVE_ANTES_SALON, JSON.stringify(mapa));
  } catch {
    // Sin espacio o modo privado: la lista sigue funcionando durante la sesión.
  }
}

function itemsInicialesAntesSalon(tipos: string[]): ItemAntesSalon[] {
  const tiene = (t: string) => tipos.includes(t);
  const lista: ItemAntesSalon[] = [];
  if (tiene('lamina')) {
    lista.push({ id: 'laminas', texto: 'Probar las láminas o el proyector antes de iniciar', hecho: false });
  } else {
    lista.push({ id: 'proposito', texto: 'Revisar el propósito y los tiempos de cada momento', hecho: false });
  }
  if (tiene('ficha') || tiene('reto')) {
    lista.push({ id: 'fichas', texto: 'Tener listas las fichas impresas o el cuaderno del grupo', hecho: false });
  } else {
    lista.push({ id: 'material', texto: 'Alistar el material impreso o del tablero', hecho: false });
  }
  lista.push({ id: 'sin-red', texto: 'Tener a la mano el plan sin proyector ni internet', hecho: false });
  lista.push({ id: 'tarjetas', texto: 'Alistar las tarjetas o la lista de apodos del grupo', hecho: false });
  if (tiene('nota')) {
    lista.push({ id: 'nota-casa', texto: 'Dejar lista la nota para la casa si la va a enviar', hecho: false });
  }
  return lista;
}

function AntesDeEntrar({
  temaClave,
  nombreTema,
  tiposMaterial = [],
}: {
  temaClave: string;
  nombreTema: string;
  tiposMaterial?: string[];
}) {
  const firmaTipos = tiposMaterial.join(',');
  const [items, setItems] = useState<ItemAntesSalon[]>(() => {
    const guardados = leerMapaAntesSalon()[temaClave];
    return guardados && guardados.length > 0 ? guardados : itemsInicialesAntesSalon(tiposMaterial);
  });
  const [nuevo, setNuevo] = useState('');

  useEffect(() => {
    const guardados = leerMapaAntesSalon()[temaClave];
    setItems(guardados && guardados.length > 0 ? guardados : itemsInicialesAntesSalon(firmaTipos ? firmaTipos.split(',') : []));
    setNuevo('');
  }, [temaClave, firmaTipos]);

  const actualizar = (siguiente: ItemAntesSalon[]) => {
    setItems(siguiente);
    guardarListaAntesSalon(temaClave, siguiente);
  };

  const alternar = (id: string) => {
    actualizar(items.map((it) => (it.id === id ? { ...it, hecho: !it.hecho } : it)));
  };

  const agregar = (ev: FormEvent) => {
    ev.preventDefault();
    const texto = nuevo.trim();
    if (!texto) return;
    actualizar([...items, { id: `p-${Date.now().toString(36)}`, texto, hecho: false, propio: true }]);
    setNuevo('');
  };

  const quitar = (id: string) => {
    actualizar(items.filter((it) => it.id !== id));
  };

  const desmarcar = () => {
    actualizar(items.map((it) => ({ ...it, hecho: false })));
  };

  const hechos = items.filter((it) => it.hecho).length;

  return (
    <div className="no-imprimir">
      <Panel
        titulo="Antes de entrar al salón"
        fin={<span className="meta">Listos: {hechos} de {items.length}</span>}
      >
        <p className="sec">
          Lista rápida para preparar {nombreTema.toLowerCase()}. Se guarda en este aparato y funciona sin internet.
        </p>
        <ul className="antes-lista">
          {items.map((it) => (
            <li key={it.id} className={`antes-item${it.hecho ? ' antes-item--hecho' : ''}`}>
              <button
                type="button"
                role="checkbox"
                aria-checked={it.hecho}
                className="antes-item__btn"
                onClick={() => alternar(it.id)}
              >
                <span className="antes-item__caja" aria-hidden="true">
                  {it.hecho && <Icono nombre="marca" tam={16} />}
                </span>
                <span className="antes-item__texto">{it.texto}</span>
              </button>
              {it.propio && (
                <button
                  type="button"
                  className="antes-item__quitar"
                  onClick={() => quitar(it.id)}
                  aria-label={`Quitar «${it.texto}»`}
                >
                  <Icono nombre="cerrar" tam={16} />
                </button>
              )}
            </li>
          ))}
        </ul>
        <form className="antes-form" onSubmit={agregar}>
          <input
            type="text"
            className="campo__control"
            value={nuevo}
            onChange={(e) => setNuevo(e.target.value)}
            placeholder="Agregar recordatorio propio…"
            maxLength={90}
            aria-label="Nuevo recordatorio antes de entrar al salón"
          />
          <Boton tipo="submit" disabled={!nuevo.trim()}>
            Agregar
          </Boton>
          {hechos > 0 && (
            <Boton onClick={desmarcar}>
              Desmarcar todo
            </Boton>
          )}
        </form>
      </Panel>
    </div>
  );
}

function periodoActualCo(): number {
  const [, mesStr, diaStr] = hoyCo().split('-');
  const mmdd = Number(mesStr) * 100 + Number(diaStr);
  if (mmdd <= 415) return 1;
  if (mmdd <= 620) return 2;
  if (mmdd <= 915) return 3;
  return 4;
}

function EsqueletoPlanear() {
  return (
    <div className="esqueleto-pila" aria-busy="true" aria-label="Cargando temas">
      <div className="esqueleto-rejilla">
        <div className="esqueleto esqueleto--tarjeta" />
        <div className="esqueleto esqueleto--tarjeta" />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Planear (lista única de temas)

export function Planear() {
  useTitulo('Planear');
  return (
    <>
      <Encabezado titulo="Planear" ilustracion="cartillas" />
      <PlanearMultigrado />
      <div className="plan-tablero">
        <div className="plan-tablero__principal">
          <TemasDelAno />
        </div>
        <aside className="plan-tablero__lateral" aria-label="Herramientas de planeación">
          <Widget
            icono="planear"
            titulo="Armar planeación"
            pie={
              <Boton variante="primario" ruta={RUTA_ARMAR} ancho>
                Armar
              </Boton>
            }
          />
          <Widget
            icono="imprimir"
            titulo="Armar ficha"
            pie={
              <Boton variante="secundario" ruta={RUTA_FICHAS} ancho>
                Abrir
              </Boton>
            }
          />
          <MisPlaneaciones />
        </aside>
      </div>
    </>
  );
}

/** Selectores visuales (materia, grado, periodo) y cuadrícula de tarjetas de temas. */
function TemasDelAno() {
  const cartilla = usePensumElegido(cartillaMateriales());
  const carga = useCarga(
    () => Promise.all([cargarCatalogo(), cargarPensum(cartilla), indiceDe(cartilla).catch(() => null)]),
    `temas-unificados-${cartilla}`,
  );
  const planesCarga = usePlanes(cartilla);
  const [periodoSel, setPeriodoSel] = useState<number>(periodoActualCo);
  const [grupoSelId, setGrupoSelId] = useState<string>('');

  const seleccionarCartilla = (id: string) => {
    elegirPensum(id);
    elegirCartillaMateriales(id);
    setGrupoSelId('');
  };

  return (
    <Cargado carga={carga} esqueleto={<EsqueletoPlanear />}>
      {([catalogo, p, indice]) => {
        const actual = catalogo.find((c) => c.id === cartilla) ?? catalogo[0];
        const materias = MATERIAS.filter((m) => catalogo.some((c) => c.materia === m));
        const grados = catalogo.filter((c) => c.materia === actual?.materia).sort((a, b) => a.grado - b.grado);
        const matActual = claveMateria(actual?.materia ?? p.materia);
        const irMateria = (materia: string) => {
          const g = actual?.grado ?? 1;
          const c = catalogo.find((x) => x.materia === materia && x.grado === g) ?? catalogo.find((x) => x.materia === materia);
          if (c) seleccionarCartilla(c.id);
        };

        const periodos = porPeriodo(p);
        const activo = periodos.find((per) => per.numero === periodoSel) ?? periodos[0];
        const listaPlanes = planesCarga.datos ?? [];
        const planGrupoActivo = listaPlanes.find((x) => x.grupo.id === grupoSelId) ?? listaPlanes[0] ?? null;

        const periodoDeTema = (t: EntradaTema): number => {
          if (!t.unidad) return 1;
          const u = p.unidades.find((x) => x.id === t.unidad);
          return u?.periodo['4'] ?? 1;
        };

        const temasIndice = indice?.temas ?? [];
        const temasPeriodo =
          temasIndice.length > 0
            ? activo
              ? temasIndice.filter((t) => periodoDeTema(t) === activo.numero)
              : temasIndice
            : [];
        const unidadesVisibles = activo ? activo.unidades : p.unidades;

        return (
          <div className="plan-contenido">
            <section className="plan-selectores" aria-label="Filtrar temas">
              <div className="plan-materias" role="group" aria-label="Materia">
                {materias.map((m) => {
                  const clave = claveMateria(m);
                  const info = clave ? MATERIAS_INFO[clave] : undefined;
                  const activa = actual?.materia === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      className={`plan-materia-ficha${activa ? ' plan-materia-ficha--activa' : ''}`}
                      data-materia={clave}
                      aria-pressed={activa}
                      onClick={() => irMateria(m)}
                    >
                      <span className="plan-materia-ficha__icono" aria-hidden="true">
                        <Icono nombre={info?.icono ?? 'materiales'} tam={26} />
                      </span>
                      <span className="plan-materia-ficha__nombre">{m}</span>
                    </button>
                  );
                })}
              </div>

              <div className="plan-grados" role="group" aria-label="Grado">
                {grados.map((c) => {
                  const activoGrado = actual?.id === c.id;
                  const corto = c.grado === 0 ? 'T' : String(c.grado);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      className={`plan-grado-btn${activoGrado ? ' plan-grado-btn--activo' : ''}`}
                      data-materia={matActual}
                      aria-pressed={activoGrado}
                      aria-label={c.gradoNombre}
                      onClick={() => seleccionarCartilla(c.id)}
                    >
                      {corto}
                    </button>
                  );
                })}
              </div>

              {periodos.length > 1 && (
                <div className="plan-periodos-fichas" role="tablist" aria-label="Periodo">
                  {periodos.map((per) => {
                    const seleccionado = activo?.numero === per.numero;
                    return (
                      <button
                        key={per.numero}
                        type="button"
                        role="tab"
                        aria-selected={seleccionado}
                        className={`plan-periodo-ficha${seleccionado ? ' plan-periodo-ficha--activo' : ''}`}
                        data-materia={matActual}
                        onClick={() => setPeriodoSel(per.numero)}
                      >
                        Periodo {per.numero}
                      </button>
                    );
                  })}
                </div>
              )}

              {listaPlanes.length > 1 && (
                <div className="plan-grupos-chips" role="group" aria-label="Grupo">
                  {listaPlanes.map(({ grupo }) => (
                    <button
                      key={grupo.id}
                      type="button"
                      className={`plan-grupo-chip${planGrupoActivo?.grupo.id === grupo.id ? ' plan-grupo-chip--activo' : ''}`}
                      aria-pressed={planGrupoActivo?.grupo.id === grupo.id}
                      onClick={() => setGrupoSelId(grupo.id)}
                    >
                      {grupo.nombre}
                    </button>
                  ))}
                </div>
              )}
            </section>

            <section className="plan-temas-seccion" aria-label="Temas del periodo">
              <div className="plan-temas-rejilla">
                {temasPeriodo.length > 0
                  ? temasPeriodo.map((t) => {
                      const planTema = planGrupoActivo?.plan.find((x) => x.tema_id === t.id);
                      const listo = t.estado === 'listo';
                      return (
                        <button
                          key={t.id}
                          type="button"
                          className={`plan-tema-tarjeta${!listo ? ' plan-tema-tarjeta--tenue' : ''}`}
                          data-materia={matActual}
                          onClick={() => {
                            elegirCartillaMateriales(p.cartilla);
                            navegar(listo ? rutaPlan(t.id) : rutaTema(t.id));
                          }}
                        >
                          <span className="plan-tema-tarjeta__cabeza">
                            <span className="plan-tema-tarjeta__icono" aria-hidden="true">
                              <Icono nombre="planear" tam={24} />
                            </span>
                            {listo && planGrupoActivo && <Faroles p={planTema} />}
                          </span>
                          <span className="plan-tema-tarjeta__nombre">{t.nombre}</span>
                          <span className="plan-tema-tarjeta__meta">{listo ? '2 clases' : 'En camino'}</span>
                        </button>
                      );
                    })
                  : unidadesVisibles.map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        className="plan-tema-tarjeta"
                        data-materia={matActual}
                        onClick={() => navegar(rutaTemaPensum(p.cartilla, u.id))}
                      >
                        <span className="plan-tema-tarjeta__cabeza">
                          <span className="plan-tema-tarjeta__icono" aria-hidden="true">
                            <Icono nombre="documento" tam={24} />
                          </span>
                        </span>
                        <span className="plan-tema-tarjeta__nombre">{u.eje ? u.titulo : nombreUnidad(u)}</span>
                        <span className="plan-tema-tarjeta__meta">2 clases</span>
                      </button>
                    ))}
              </div>

              {temasPeriodo.length > 0 && unidadesVisibles.length > 0 && (
                <div className="plan-pensum-atajos">
                  {unidadesVisibles.map((u) => (
                    <Boton key={u.id} variante="texto" icono="documento" ruta={rutaTemaPensum(p.cartilla, u.id)}>
                      Pensum · {u.eje ? u.titulo : nombreUnidad(u)}
                    </Boton>
                  ))}
                </div>
              )}
            </section>
          </div>
        );
      }}
    </Cargado>
  );
}

const rutaTemaPensum = (cartilla: string, unidad: string) => `/docente/planear/tema/${encodeURIComponent(cartilla)}/${encodeURIComponent(unidad)}`;

/** Ficha de un tema del pensum: qué se ve, DBA y desempeños, y el atajo para armar su clase. */
export function TemaPensum({ cartilla, unidad }: { cartilla: string; unidad: string }) {
  const carga = useCarga(() => Promise.all([cargarPensum(cartilla), indiceDe(cartilla), cargarJuegosUnidad(cartilla)]).then(([p, i, juegosDe]) => ({ ...p, indice: i, juegosDe })), `pensum-mat-${cartilla}`);
  const u = carga.datos?.unidades.find((x) => x.id === unidad);
  useTitulo(u ? u.titulo : 'Tema');
  return (
    <Cargado carga={carga}>
      {(p) => {
        const un = p.unidades.find((x) => x.id === unidad);
        if (!un) return <NoHay volver="/docente/planear" etiqueta="Planear" />;
        const dba = (id: string) => p.dba.find((d) => d.id === id)?.texto;
        const temas = (p.indice?.temas ?? []).filter((t) => t.unidad === un.id && t.estado === 'listo');
        return (
          <div className="pensum">
            <Encabezado titulo={un.titulo} meta={`${nombreCartilla(p)} · Periodo ${un.periodo['4']}`} volver={{ ruta: '/docente/planear', etiqueta: 'Planear' }} />
            <div className="mat-acciones">
              <Boton variante="primario" icono="planear" onClick={() => armarConTema(p.cartilla, un.id)}>
                Armar la clase de este tema
              </Boton>
              <Boton icono="imprimir" onClick={() => abrirFichasConTema(p.cartilla, un.id)}>
                Fichas del tema
              </Boton>
              <Boton icono="juegos" ruta={`/docente/juegos?materia=${encodeURIComponent(p.materia)}&grado=${p.grado}`}>
                Juegos de {p.materia.toLowerCase()} {p.gradoNombre}
              </Boton>
            </div>
            <AntesDeEntrar
              temaClave={`pensum:${p.cartilla}:${un.id}`}
              nombreTema={un.titulo}
              tiposMaterial={temas.flatMap((t) => t.materiales.map((m) => m.tipo))}
            />
            {temas.length > 0 && (
              <Panel titulo="Materiales de clase" filas>
                {temas.map((t) => (
                  <Fila
                    key={t.id}
                    icono="planear"
                    titulo={t.nombre}
                    detalle={`${t.titulo} · ${t.materiales.length} materiales: guía, 2 clases, láminas, fichas, reto y nota para la casa`}
                    alTocar={() => {
                      elegirCartillaMateriales(p.cartilla);
                      navegar(rutaPlan(t.id));
                    }}
                  />
                ))}
              </Panel>
            )}
            <article className="pensum__doc">
              <UnidadVista u={un} dba={dba} juegos={p.juegosDe(un.id)} />
            </article>
          </div>
        );
      }}
    </Cargado>
  );
}

// ---------------------------------------------------------------- Plan de un tema

/** Una clase a la vez: el docente abre la de hoy sin pasar por la otra. */
function ClasesDelPlan({ clases, entrada }: { clases: Material[]; entrada: EntradaTema }) {
  const [abierta, setAbierta] = useState(0);
  const m = clases[abierta];
  if (!m) return null;
  return (
    <section className="plan-clase">
      {clases.length > 1 ? (
        <div className="plan-vista-toggle plan-clases" role="group" aria-label="Clase del tema">
          {clases.map((c, i) => (
            <button key={c.id} type="button" className={`plan-vista-btn${i === abierta ? ' plan-vista-btn--activo' : ''}`} aria-pressed={i === abierta} onClick={() => setAbierta(i)}>
              {nombreClase(c)}
            </button>
          ))}
        </div>
      ) : (
        <h2 className="h3">{nombreClase(m)}</h2>
      )}
      <CuerpoMaterial key={m.id} material={m} nombreTema={entrada.nombre} otros={entrada.materiales} temaId={entrada.id} rutaMaterial={(id) => rutaTema(entrada.id, id)} />
      <div className="mat-acciones">
        <Boton icono="imprimir" ruta={rutaTema(entrada.id, m.id)}>
          Abrir para imprimir
        </Boton>
      </div>
    </section>
  );
}

export function PlanTema({ tema }: { tema: string }) {
  const carga = useCarga(async () => {
    const indice = await cargarIndice();
    const entrada = indice.temas.find((t) => t.id === tema);
    return { entrada, doc: entrada?.estado === 'listo' ? await cargarTema(entrada) : undefined };
  }, tema);
  useTitulo(`Plan de ${carga.datos?.entrada?.nombre ?? 'un tema'}`);
  return (
    <Cargado carga={carga}>
      {({ entrada, doc }) => {
        if (!entrada) return <NoHay volver="/docente/planear" etiqueta="Planear" />;
        const planeadores = doc?.materiales.filter((m) => m.tipo === 'planeador') ?? [];
        return (
          <>
            <Encabezado titulo={`Plan de ${entrada.nombre}`} meta={planeadores.length ? planeadores.map(nombreClase).join('. ') : entrada.titulo} volver={{ ruta: '/docente/planear', etiqueta: 'Planear' }} />
            {doc ? (
              <>
                <div className="mat-acciones">
                  <Boton variante="primario" icono="proyectar" ruta={`/proyectar/${entrada.id}`}>
                    Proyectar {entrada.nombre.toLowerCase()}
                  </Boton>
                  <Boton icono="documento" ruta={rutaTema(entrada.id)}>
                    Materiales del tema
                  </Boton>
                </div>
                <FechasDelTema tema={entrada.id} nombre={entrada.nombre} />
                <AntesDeEntrar
                  temaClave={`tema:${cartillaMateriales()}:${entrada.id}`}
                  nombreTema={entrada.nombre}
                  tiposMaterial={entrada.materiales.map((m) => m.tipo)}
                />
                <ClasesDelPlan clases={planeadores} entrada={entrada} />
              </>
            ) : (
              <Panel>
                <Vacio
                  titulo={`El plan de ${entrada.nombre.toLowerCase()} aún no está disponible`}
                  texto="Mientras se publican las láminas y el planeador de este tema, puede armar su propia clase a partir del pensum."
                >
                  <Boton variante="primario" icono="planear" ruta={RUTA_ARMAR}>
                    Armar mi planeación
                  </Boton>
                </Vacio>
              </Panel>
            )}
          </>
        );
      }}
    </Cargado>
  );
}

// ---------------------------------------------------------------- Materiales de un tema

export function TemaMateriales({ tema }: { tema: string }) {
  const carga = useCarga(cargarIndice, 'indice');
  const entrada = carga.datos?.temas.find((t) => t.id === tema);
  useTitulo(entrada ? `Materiales de ${entrada.nombre}` : 'Materiales del tema');
  return (
    <Cargado carga={carga}>
      {(indice) => {
        const e = indice.temas.find((t) => t.id === tema);
        if (!e) return <NoHay volver="/docente/planear" etiqueta="Planear" />;
        return (
          <>
            <Encabezado titulo={e.nombre} meta={`${e.titulo} · ${e.territorio}`} volver={{ ruta: '/docente/planear', etiqueta: 'Planear' }} />
            {e.estado === 'listo' ? (
              <div className="mat-acciones">
                <Boton variante="primario" icono="proyectar" ruta={`/proyectar/${e.id}`}>
                  Proyectar {e.nombre.toLowerCase()}
                </Boton>
                <Boton icono="planear" ruta={rutaPlan(e.id)}>
                  Ver el plan
                </Boton>
              </div>
            ) : (
              <Panel>
                <Vacio
                  titulo={`Los materiales de ${e.nombre.toLowerCase()} están en preparación`}
                  texto="Mientras se publican las láminas y fichas de este tema, puede armar una planeación con las actividades del pensum."
                >
                  <Boton variante="primario" icono="planear" ruta={RUTA_ARMAR}>
                    Armar mi planeación
                  </Boton>
                </Vacio>
              </Panel>
            )}
            <AntesDeEntrar
              temaClave={`tema:${cartillaMateriales()}:${e.id}`}
              nombreTema={e.nombre}
              tiposMaterial={e.materiales.map((m) => m.tipo)}
            />
            <Panel filas>{RANURAS.filter((r) => !e.ranuras || e.ranuras.includes(r.ranura)).map((r) => fila(e, r, indice))}</Panel>
            {e.estado === 'listo' && (
              <Panel titulo="Hojas listas para juegos de aula" filas>
                {PLANTILLAS_ACTIVIDAD.filter((a) => (a.desdeGrado ?? 0) <= (Number(indice.cartilla.split('-').pop()) || 0)).map((a) => (
                  <Fila
                    key={a.id}
                    ruta={rutaTema(e.id, idHojaActividad(e.id, a.id))}
                    icono="documento"
                    titulo={a.nombre}
                    detalle={`${a.paraQue} · Se proyecta y se imprime`}
                  />
                ))}
              </Panel>
            )}
          </>
        );
      }}
    </Cargado>
  );
}

function fila(e: EntradaTema, r: (typeof RANURAS)[number], _indice: Indice) {
  const id = `${e.id}-${r.ranura}`;
  const listo = e.materiales.find((m) => m.id === id);
  return listo ? (
    <Fila key={id} ruta={rutaTema(e.id, id)} icono="documento" titulo={listo.titulo} detalle={listo.subtitulo} />
  ) : (
    <Fila key={id} ruta={rutaTema(e.id, id)} icono="documento" tenue titulo={r.nombre} detalle="En preparación" />
  );
}

// ---------------------------------------------------------------- Un material

export function MaterialPagina({ tema, id }: { tema: string; id: string }) {
  const carga = useCarga(() => cargarMaterial(tema, id), `${tema}/${id}`);
  useTitulo(carga.datos?.material?.titulo ?? carga.datos?.ranura?.nombre ?? 'Material');
  return (
    <Cargado carga={carga}>
      {({ indice, entrada, tema: doc, material, ranura }) => {
        if (!entrada) return <NoHay volver="/docente/planear" etiqueta="Planear" />;
        const volver = { ruta: rutaTema(entrada.id), etiqueta: entrada.nombre };
        if (material)
          return <MaterialPantalla material={material} nombreTema={entrada.nombre} volver={volver} rutaProyectar={`/proyectar/${entrada.id}/${material.id}`} rutaMaterial={(m) => rutaTema(entrada.id, m)} />;
        if (!ranura) return <NoHay volver={volver.ruta} etiqueta={volver.etiqueta} />;
        const mientras = (doc?.materiales ?? []).map((m) => ({ ruta: rutaTema(entrada.id, m.id), titulo: m.titulo }));
        return <MaterialHueco nombre={ranura.nombre} aqui={ranura.aqui} tipo={indice.tipos[ranura.tipo]} tema={`${entrada.nombre} · ${entrada.titulo}`} volver={volver} mientras={mientras} />;
      }}
    </Cargado>
  );
}

function NoHay({ volver, etiqueta }: { volver: string; etiqueta: string }) {
  return (
    <Panel>
      <Vacio titulo="No encontramos ese material" texto="Puede que el enlace sea viejo.">
        <Boton ruta={volver}>Volver a {etiqueta}</Boton>
      </Vacio>
    </Panel>
  );
}
