// Docente: Planear y Materiales del tema (esqueleto §2.2). Todo sale del paquete de la cartilla
// (src/materiales); no hay datos de niños, así que estas pantallas no llevan cortina.
// El plan por grupo (fechas de la clase 1 y 2 y su estado) vive en FechasPlan.tsx.
import { useState } from 'react';
import { Boton, Encabezado, Fila, Panel, RejillaTarjetas, TarjetaNav, Vacio } from './base';
import { Cargado, useCarga, useTitulo } from './comun';
import { hoyCo } from './docente';
import { ElegirCartilla } from './ElegirCartilla';
import { cargarIndice, cargarMaterial, cargarTema, cartillaMateriales, elegirCartillaMateriales, indiceDe, RANURAS, type EntradaTema, type Indice, type Material } from '../materiales/datos';
import { useDuracion } from '../materiales/duracion';
import { navegar } from '../navegacion';
import { armarConTema, MisPlaneaciones, RUTA_ARMAR } from '../armador/Armador';
import { cargarCatalogo, cargarPensum, elegirPensum, nombreCartilla, nombreUnidad, porPeriodo, usePensumElegido } from '../pensum/datos';
import { ElegirPensum } from '../pensum/ElegirPensum';
import { UnidadVista } from '../pensum/PaginaPensum';
import { FechasDelTema, PlanDeGrupos } from './FechasPlan';
import { CuerpoMaterial, MaterialHueco, MaterialPantalla } from '../materiales/Material';

const rutaTema = (t: string, id = '') => `/docente/temas/${encodeURIComponent(t)}${id ? `/${encodeURIComponent(id)}` : ''}`;
const rutaPlan = (t: string) => `/docente/planear/${encodeURIComponent(t)}`;

/** "Clase 1: mirar y jugar" desde el título del planeador (el texto viene del .md). */
const nombreClase = (m: Material) => m.titulo;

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

// ---------------------------------------------------------------- Planear (lista de temas)

export function Planear() {
  useTitulo('Planear');
  const duracion = useDuracion();
  // Solo algunas cartillas traen láminas y planeadores listos: sin ellos, Planear sigue con el pensum.
  const carga = useCarga(() => cargarIndice().catch(() => null), 'indice-planear');
  return (
    <>
      <Encabezado titulo="Planear" meta="Todos los temas del año, de transición a 5.°" ilustracion="cartillas" />
      <ElegirCartilla />
      <Panel titulo="Mi planeación">
        <p className="sec">Elija la duración, cuántas actividades, el tema y las actividades; sale en el formato del colegio, para imprimir o bajar en Word.</p>
        <RejillaTarjetas>
          <TarjetaNav ruta={RUTA_ARMAR} ilustracion="planear" icono="planear" titulo="Armar mi planeación" detalle="Imprimir o bajar en Word" />
          <TarjetaNav ruta="/docente/calendario" ilustracion="mi-mes" icono="calendario" titulo="Mi mes" detalle="Fechas de clases del grupo" />
        </RejillaTarjetas>
      </Panel>
      <MisPlaneaciones />
      <Cargado carga={carga} esqueleto={<EsqueletoPlanear />}>
        {(indice) =>
          indice && (
            <>
              <PlanDeGrupos indice={indice} />
              <Panel titulo="Temas con láminas de la cartilla">
                <RejillaTarjetas>
                  {indice.temas.map((t) => (
                    <TarjetaNav
                      key={t.id}
                      ruta={t.estado === 'listo' ? rutaPlan(t.id) : rutaTema(t.id)}
                      icono="planear"
                      tenue={t.estado === 'pendiente'}
                      titulo={t.nombre}
                      cifra={t.estado === 'listo' ? `${t.materiales.length} materiales` : 'En camino'}
                      detalle={t.estado === 'listo' ? `${t.titulo} · 2 clases de ${duracion} min` : 'Láminas en camino'}
                    />
                  ))}
                </RejillaTarjetas>
              </Panel>
            </>
          )
        }
      </Cargado>
      <TemasDelAno />
    </>
  );
}

/** Todos los temas del pensum, por materia, grado y periodo. Cada uno abre su ficha. */
function TemasDelAno() {
  const cartilla = usePensumElegido(cartillaMateriales());
  const carga = useCarga(() => Promise.all([cargarCatalogo(), cargarPensum(cartilla)]), `temas-${cartilla}`);
  const [periodoSel, setPeriodoSel] = useState<number>(periodoActualCo);

  return (
    <Cargado carga={carga} esqueleto={<EsqueletoPlanear />}>
      {([catalogo, p]) => {
        const periodos = porPeriodo(p);
        const activo = periodos.find((per) => per.numero === periodoSel) ?? periodos[0];
        return (
          <>
            <Panel titulo="Temas del año">
              <p className="sec">Matemáticas, español e inglés de transición a 5.°, con sus DBA y desempeños, así que toque un tema para verlo y armar su clase.</p>
              <ElegirPensum catalogo={catalogo} valor={cartilla} elegir={elegirPensum} />
              {periodos.length > 1 && (
                <div className="plan-periodos" role="tablist" aria-label="Periodos del año">
                  {periodos.map((per) => {
                    const seleccionado = activo?.numero === per.numero;
                    return (
                      <button
                        key={per.numero}
                        type="button"
                        role="tab"
                        aria-selected={seleccionado}
                        className={`plan-periodo-tab${seleccionado ? ' plan-periodo-tab--activo' : ''}`}
                        onClick={() => setPeriodoSel(per.numero)}
                      >
                        Periodo {per.numero}
                      </button>
                    );
                  })}
                </div>
              )}
            </Panel>
            {activo && (
              <Panel
                key={activo.numero}
                titulo={`${nombreCartilla(p)} · Periodo ${activo.numero}${activo.titulo ? ` · ${activo.titulo}` : ''}`}
              >
                <RejillaTarjetas>
                  {activo.unidades.map((u) => (
                    <TarjetaNav
                      key={u.id}
                      ruta={rutaTemaPensum(p.cartilla, u.id)}
                      icono="documento"
                      titulo={u.eje ? u.titulo : nombreUnidad(u)}
                      cifra={`${u.temas.length} ${u.temas.length === 1 ? 'tema' : 'temas'}`}
                      detalle={resumen(u.temas)}
                    />
                  ))}
                </RejillaTarjetas>
              </Panel>
            )}
          </>
        );
      }}
    </Cargado>
  );
}

const rutaTemaPensum = (cartilla: string, unidad: string) => `/docente/planear/tema/${encodeURIComponent(cartilla)}/${encodeURIComponent(unidad)}`;
const resumen = (temas: string[]) => {
  const t = temas.join('; ');
  return t.length > 110 ? `${t.slice(0, 107).trimEnd()}…` : t;
};

/** Ficha de un tema del pensum: qué se ve, DBA y desempeños, y el atajo para armar su clase. */
export function TemaPensum({ cartilla, unidad }: { cartilla: string; unidad: string }) {
  const carga = useCarga(() => Promise.all([cargarPensum(cartilla), indiceDe(cartilla)]).then(([p, i]) => Object.assign(p, { indice: i })), `pensum-mat-${cartilla}`);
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
              <Boton icono="juegos" ruta={`/docente/juegos?materia=${encodeURIComponent(p.materia)}&grado=${p.grado}`}>
                Juegos de {p.materia.toLowerCase()} {p.gradoNombre}
              </Boton>
            </div>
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
              <UnidadVista u={un} dba={dba} />
            </article>
          </div>
        );
      }}
    </Cargado>
  );
}

// ---------------------------------------------------------------- Plan de un tema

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
                {planeadores.map((m) => (
                  <section key={m.id} className="plan-clase">
                    <h2 className="h3">{m.titulo}</h2>
                    <CuerpoMaterial material={m} nombreTema={entrada.nombre} otros={entrada.materiales} temaId={entrada.id} rutaMaterial={(id) => rutaTema(entrada.id, id)} />
                    <div className="mat-acciones">
                      <Boton icono="imprimir" ruta={rutaTema(entrada.id, m.id)}>
                        Abrir para imprimir
                      </Boton>
                    </div>
                  </section>
                ))}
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
            <Panel filas>{RANURAS.filter((r) => !e.ranuras || e.ranuras.includes(r.ranura)).map((r) => fila(e, r, indice))}</Panel>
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
