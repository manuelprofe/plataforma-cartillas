// Los pasos del docente (pedido de Manuel, 27 dic): Planear, Preparar, Dar clase y Revisar, y lo que quedó
// pendiente vuelve a Planear. Planear vive en Materiales.tsx y Dar clase es PanelHoy con vista «clase».
import './ciclo.css';
import './hoy.css';
import { abrirFichasConTema } from '../armador/fichas/ruta';
import { cargarIndice, elegirCartillaMateriales, type EntradaTema } from '../materiales/datos';
import { navegar } from '../navegacion';
import { useRefuerzosAbiertosGrupo } from './apoyoEscolar';
import { Boton, Enlace, Panel, Vacio } from './base';
import { Cargado, useCarga, useTitulo } from './comun';
import { Cuadro, Cuadros, ElegirGrupo, Titulo } from './Cuadros';
import { cargarGrupos, cargarNinos, cartillaDeGrupo, hoyCo, type GrupoDoc } from './docente';
import { gradoANumero, soloTransicion, useMapaMultigrado } from './gradosGrupo';
import { useGrupoElegido, usarCartilla } from './grupoElegido';
import { cargarResumenHoy } from './hoy';
import { Icono } from './Icono';
import { cargarPlan, type PlanTema } from './planGrupo';
import { proximaDelGrupo } from './proximaClaseGrupo';

const rutaGrupo = (id: string, sub: string) => `/docente/grupos/${encodeURIComponent(id)}${sub}`;
const rutaMaterial = (tema: string, id: string) => `/docente/temas/${encodeURIComponent(tema)}/${encodeURIComponent(id)}`;

function SinGrupos() {
  return (
    <Panel>
      <Vacio titulo="Primero cree su grupo" texto="Con el grupo creado, aquí aparece lo de su grado.">
        <Boton variante="primario" icono="crear" ruta="/docente/grupos">
          Crear grupo
        </Boton>
      </Vacio>
    </Panel>
  );
}

// ---------------------------------------------------------------- Preparar

/** Todo lo de un tema en seis cuadros: ya viene hecho y se abre con un toque. Desde Planear llega con su tema puesto. */
export function Preparar({ cartilla, temaId }: { cartilla?: string; temaId?: string }) {
  useTitulo('Preparar');
  const grupos = useCarga(cargarGrupos, 'grupos');
  const grupo = useGrupoElegido(grupos.datos ?? []);
  const clase = useCarga(() => (grupo ? proximaDelGrupo(grupo) : Promise.resolve(null)), `preparar-${grupo?.id ?? 'ninguno'}`);
  const cartillaTema = cartilla ?? (grupo ? cartillaDeGrupo(grupo) : undefined);
  const indice = useCarga(() => (cartillaTema ? cargarIndice(cartillaTema) : Promise.resolve(null)), `preparar-indice-${cartillaTema ?? 'ninguno'}`);
  const elegido = temaId ? indice.datos?.temas.find((t) => t.id === temaId) : undefined;
  return (
    <>
      <Titulo titulo="Preparar" />
      <Cargado carga={grupos}>
        {(lista) =>
          !grupo ? (
            <SinGrupos />
          ) : (
            <>
              <ElegirGrupo grupos={lista} actual={grupo} />
              <Cargado carga={clase}>
                {(sigue) => {
                  const c = elegido && cartillaTema ? { id: elegido.id, nombre: elegido.nombre, unidad: elegido.unidad, cartilla: cartillaTema, proxima: null } : sigue;
                  const tema = c && c.cartilla === cartillaTema ? indice.datos?.temas.find((t) => t.id === c.id) : undefined;
                  if (!c) return <Vacio titulo="Este grado aún no tiene temas" texto="Elija otro grupo para ver sus materiales." />;
                  const abrir = (tipo: string) => {
                    const m = tema?.materiales.find((x) => x.tipo === tipo);
                    usarCartilla(c.cartilla);
                    navegar(m ? rutaMaterial(c.id, m.id) : `/docente/temas/${encodeURIComponent(c.id)}`);
                  };
                  return (
                    <>
                      <Enlace ruta="/docente/planear" className="ciclo-tema">
                        <span className="ciclo-tema__texto">
                          <span className="meta">{elegido ? 'Tema elegido' : c.proxima ? 'Su próxima clase' : 'Tema sugerido'}</span>
                          <strong>{c.nombre}</strong>
                        </span>
                        <span className="ciclo-tema__cambiar">
                          Cambiar
                          <Icono nombre="siguiente" tam={20} />
                        </span>
                      </Enlace>
                      <Cuadros nombre="Preparar la clase" seis>
                        <Cuadro
                          icono="planear"
                          titulo="Guía"
                          alTocar={() => {
                            usarCartilla(c.cartilla);
                            navegar(`/docente/planear/${encodeURIComponent(c.id)}`);
                          }}
                        />
                        <Cuadro icono="cartillas" titulo="Láminas" alTocar={() => abrir('laminas')} />
                        <Cuadro icono="imprimir" titulo="Fichas" alTocar={() => abrir('ficha')} />
                        <Cuadro icono="juegos" titulo="Juegos" ruta="/docente/juegos" />
                        <Cuadro icono="meta" titulo="Evaluación" alTocar={() => abrir('prueba')} />
                        <Cuadro icono="mochila" titulo="Tarea" ruta={rutaGrupo(grupo.id, '/tareas')} />
                      </Cuadros>
                      <div className="ciclo-fila">
                        <Boton icono="imprimir" onClick={() => abrirFichasConTema(c.cartilla, c.unidad ?? '')}>
                          Armar ficha
                        </Boton>
                        <Boton icono="juegos" ruta="/docente/juegos/armar">
                          Armar juego
                        </Boton>
                      </div>
                    </>
                  );
                }}
              </Cargado>
            </>
          )
        }
      </Cargado>
    </>
  );
}

// ---------------------------------------------------------------- Revisar

export function Revisar() {
  useTitulo('Revisar');
  const grupos = useCarga(cargarGrupos, 'grupos');
  const grupo = useGrupoElegido(grupos.datos ?? []);
  const mapa = useMapaMultigrado();
  const resumen = useCarga(
    async () => (grupo ? cargarResumenHoy(grupo, (await cargarNinos(grupo.id)).filter((n) => !n.archivado_en)).catch(() => null) : null),
    `revisar-${grupo?.id ?? 'ninguno'}`,
  );
  const faltan = resumen.datos?.tareasAbiertas?.reduce((s, t) => s + t.faltan.length, 0) ?? 0;
  return (
    <>
      <Titulo titulo="Revisar" />
      <Cargado carga={grupos}>
        {(lista) =>
          !grupo ? (
            <SinGrupos />
          ) : (
            <>
              <ElegirGrupo grupos={lista} actual={grupo} />
              <Cuadros nombre="Revisar el grupo">
                <Cuadro icono="mochila" titulo="Tareas" detalle={faltan ? `${faltan} sin entregar` : undefined} ruta={rutaGrupo(grupo.id, '/tareas')} />
                {soloTransicion(grupo, mapa) ? (
                  <Cuadro icono="asistencia" titulo="Asistencia" ruta={rutaGrupo(grupo.id, '/asistencia')} />
                ) : (
                  <Cuadro icono="registro" titulo="Notas" ruta={`/docente/notas/${encodeURIComponent(grupo.id)}`} />
                )}
                <Cuadro icono="uso" titulo="Avance" ruta={rutaGrupo(grupo.id, '/avance')} />
                <Cuadro icono="documento" titulo="Informe" ruta={rutaGrupo(grupo.id, '/informe')} />
              </Cuadros>
            </>
          )
        }
      </Cargado>
    </>
  );
}

// ---------------------------------------------------------------- Lo que quedó pendiente (el lazo hacia Planear)

const COMO = { 'a-medias': 'Quedó a medias', 'no-se-dio': 'No se dio' } as const;

/** Temas que el docente cerró «a medias» o «no se dio» y que siguen abiertos. */
export function temasPendientes(plan: PlanTema[]): { tema: string; motivo: string }[] {
  return plan.flatMap((p) => {
    const como = p.ajustes?.cierre?.como;
    return p.estado !== 'hecho' && (como === 'a-medias' || como === 'no-se-dio') ? [{ tema: p.tema_id, motivo: COMO[como] }] : [];
  });
}

/** A comienzo de año, o cuando el grupo no ha visto nada, se propone mirar cómo llegan los niños. */
export const convieneLlegada = (plan: PlanTema[], hoy: string) => !plan.some((p) => p.estado === 'hecho' || p.clase1) || (Number(hoy.slice(5, 7)) <= 2 && !plan.some((p) => p.estado === 'hecho' && (p.clase1 ?? '') >= `${hoy.slice(0, 4)}-01-01`));

export function LoPendiente({ grupo, conLlegada = false }: { grupo: GrupoDoc; conLlegada?: boolean }) {
  const cartilla = cartillaDeGrupo(grupo);
  const refuerzos = useRefuerzosAbiertosGrupo(grupo.id);
  const carga = useCarga(async () => {
    const [plan, indice, ninos] = await Promise.all([cargarPlan(grupo.id, cartilla), cargarIndice(cartilla), cargarNinos(grupo.id)]);
    return { plan, temas: new Map(indice.temas.map((t) => [t.id, t.nombre])), ninos: new Map(ninos.map((n) => [n.id, n.apodo])) };
  }, `pendiente-${grupo.id}-${cartilla}`);
  if (!carga.datos) return null;
  const { plan, temas, ninos } = carga.datos;
  const abiertos = temasPendientes(plan);
  const llegada = conLlegada && convieneLlegada(plan, hoyCo());
  const deNinos = refuerzos.filter((r) => ninos.has(r.estudiante_id));
  if (!abiertos.length && !deNinos.length && !llegada) return null;
  return (
    <section className="ciclo-pendiente" aria-label="Lo que quedó pendiente">
      <h2>{abiertos.length || deNinos.length ? 'Por retomar' : 'Para empezar'}</h2>
      {llegada && (
        <Enlace ruta="/docente/llegada" className="ciclo-pendiente__item">
          <Icono nombre="brujula" />
          <span>
            <strong>¿Cómo llegan los niños?</strong>
            <span className="meta">Actividades sin nota</span>
          </span>
          <Icono nombre="siguiente" />
        </Enlace>
      )}
      {abiertos.slice(0, 3).map((x) => (
        <button
          key={x.tema}
          type="button"
          className="ciclo-pendiente__item"
          onClick={() => {
            usarCartilla(cartilla);
            navegar(`/docente/planear/${encodeURIComponent(x.tema)}`);
          }}
        >
          <Icono nombre="planear" />
          <span>
            <strong>{temas.get(x.tema) ?? 'Tema por terminar'}</strong>
            <span className="meta">{x.motivo}</span>
          </span>
          <Icono nombre="siguiente" />
        </button>
      ))}
      {deNinos.slice(0, 3).map((r) => (
        <Enlace key={r.id} ruta={rutaGrupo(grupo.id, '')} className="ciclo-pendiente__item">
          <Icono nombre="companero" />
          <span>
            <strong>{r.que_reforzar}</strong>
            <span className="meta">Reforzar con {ninos.get(r.estudiante_id)}</span>
          </span>
          <Icono nombre="siguiente" />
        </Enlace>
      ))}
    </section>
  );
}

// ---------------------------------------------------------------- Cómo llegan los niños

const MATERIAS_LLEGADA = [
  { clave: 'matematicas', nombre: 'Matemáticas' },
  { clave: 'espanol', nombre: 'Español' },
  { clave: 'ingles', nombre: 'Inglés' },
] as const;

/** Tres temas repartidos en el año: uno del comienzo, uno de la mitad y uno del final. */
export function repartidos<T>(lista: T[]): T[] {
  if (lista.length <= 3) return lista;
  return [lista[0], lista[Math.floor((lista.length - 1) / 2)], lista[lista.length - 1]];
}

/** Retos del grado anterior para mirar con qué llegan; en transición, los de su propio grado. */
export function Llegada() {
  useTitulo('¿Cómo llegan?');
  const grupos = useCarga(cargarGrupos, 'grupos');
  const grupo = useGrupoElegido(grupos.datos ?? []);
  const grado = grupo ? gradoANumero(grupo.grado) : null;
  const anterior = grado ? grado - 1 : 0;
  const carga = useCarga(async () => {
    if (grado === null) return [];
    return Promise.all(
      MATERIAS_LLEGADA.map(async (m) => {
        const cartilla = `${m.clave}-${anterior}`;
        const indice = await cargarIndice(cartilla).catch(() => null);
        const con = (indice?.temas ?? []).flatMap((t: EntradaTema) => {
          const prueba = t.materiales.find((x) => x.tipo === 'prueba');
          return prueba ? [{ tema: t.id, nombre: t.nombre, prueba: prueba.id }] : [];
        });
        return { ...m, cartilla, retos: repartidos(con) };
      }),
    );
  }, `llegada-${grupo?.id ?? 'ninguno'}`);
  return (
    <>
      <Titulo titulo="¿Cómo llegan?" sobre="Sin nota: solo para saber por dónde empezar" volver={{ ruta: '/docente/planear', etiqueta: 'Planear' }} />
      <ElegirGrupo grupos={grupos.datos ?? []} actual={grupo} />
      <Cargado carga={carga}>
        {(materias) => (
          <div className="ciclo-llegada">
            {materias.map((m) => (
              <Panel key={m.clave} titulo={m.nombre}>
                <div className="ciclo-pendiente__lista">
                  {m.retos.map((r) => (
                    <button
                      key={r.tema}
                      type="button"
                      className="ciclo-pendiente__item"
                      onClick={() => {
                        elegirCartillaMateriales(m.cartilla);
                        navegar(rutaMaterial(r.tema, r.prueba));
                      }}
                    >
                      <span>
                        <strong>{r.nombre}</strong>
                      </span>
                      <Icono nombre="siguiente" />
                    </button>
                  ))}
                </div>
              </Panel>
            ))}
          </div>
        )}
      </Cargado>
    </>
  );
}
