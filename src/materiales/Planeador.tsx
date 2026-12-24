// Formato del planeador de clase, en cuadrícula como un formato institucional: encabezado
// (institución, docente, área, grado, grupo, fecha, tema, clase, duración), referentes (DBA,
// estándares y desempeños) y la clase por momentos (inicio, desarrollo, cierre) con su tiempo,
// actividades, recursos y evaluación. En celular las filas se apilan; impreso cabe en carta.
// El contenido sale del documento del material; aquí solo se acomoda.
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Enlace } from '../adultos/base';
import { Icono } from '../adultos/Icono';
import { leer, useCuenta } from '../adultos/cuenta';
import { cartillaMateriales, rotulosReferentes } from './datos';
import { identidadColegio, type IdentidadColegio } from '../adultos/docente';
import { COLOR_1, COLOR_2, tintaSobre } from '../adultos/Identidad';
import { Boton } from '../adultos/base';
import type { Bloque, Enlace as EnlaceMaterial, EntradaTema, Fase, Material } from './datos';
import { esHojaActividad, idHojaActividad } from '../armador/hojaActividad';
import { Texto } from './Material';
import { apoyosDe, TITULO_APOYOS } from './apoyos';
import { ajustarDuracion, DURACIONES, elegirDuracion, useDuracion } from './duracion';
import './planeador.css';

type Momento = Extract<Bloque, { tipo: 'momento' }>;

const NOMBRE_FASE: Record<Fase, string> = { inicio: 'Inicio', desarrollo: 'Desarrollo', cierre: 'Cierre' };

/** Título y texto de un momento ("**Apertura.** Cuente…"); `punto`: el título cerraba con punto. */
function partes(m: Momento) {
  const r = /^\*\*(.+?)\*\*\s*(.*)$/.exec(m.momento);
  return r ? { titulo: r[1].replace(/[.:]$/, ''), cuerpo: r[2], punto: /[.:]$/.test(r[1]) } : { titulo: m.momento, cuerpo: '', punto: false };
}

/** El texto que seguía al título se lee solo: sin el signo que los unía y con mayúscula inicial. */
const enMayuscula = (t: string) => t.replace(/^[\s:;,.]+/, '').replace(/^(\**)(\p{Ll})/u, (_, n: string, l: string) => n + l.toUpperCase());

/** Un momento sin nada que hacer (las transiciones) no es una fila: sus minutos van aparte. */
const vacio = (m: Momento) => !partes(m).cuerpo && !m.material && !m.observar && !m.sinProyector;

/** Fase de cada momento: la del contenido; si no la trae, el primero abre, el de autoevaluar o "Cierre" cierra. */
export function fases(momentos: Momento[]): Fase[] {
  const conTexto = momentos.map((m, i) => ({ m, i })).filter(({ m }) => !vacio(m));
  const primero = conTexto[0]?.i;
  return momentos.map((m, i) => {
    if (m.fase) return m.fase;
    if (/^cierre\b/i.test(partes(m).titulo) || m.ritmo === 'autoevaluar') return 'cierre';
    return i === primero ? 'inicio' : 'desarrollo';
  });
}

/** Docente de la planeación cuando la abre otra persona (el coordinador revisando una entrega). */
export const DocenteDelPlan = createContext<string | undefined>(undefined);

/** Nombre del docente y de su colegio, si hay sesión; si no, renglones para llenar a mano. */
function useQuien() {
  const ajeno = useContext(DocenteDelPlan);
  const cuenta = useCuenta();
  const perfil = cuenta.tipo === 'dentro' ? cuenta.perfil : undefined;
  const [identidad, setIdentidad] = useState<IdentidadColegio | null>(null);
  const colegioId = perfil?.colegio_id ?? null;
  useEffect(() => {
    let vigente = true;
    identidadColegio(colegioId)
      .then((n) => vigente && setIdentidad(n))
      .catch(() => {});
    return () => {
      vigente = false;
    };
  }, [colegioId]);
  // Área y grado: del catálogo de cartillas (una lectura pequeña); el contenido puede fijarlos.
  const [cartilla, setCartilla] = useState<{ materia?: string | null; grado?: string | null }>({});
  const id = cartillaMateriales();
  useEffect(() => {
    let vigente = true;
    if (perfil)
      leer<{ materia: string | null; grado: string | null }>('cartillas', `select=materia,grado&id=eq.${encodeURIComponent(id)}`)
        .then((f) => vigente && f[0] && setCartilla(f[0]))
        .catch(() => {});
    return () => {
      vigente = false;
    };
  }, [id, perfil]);
  return { docente: ajeno ?? (perfil?.rol === 'docente' ? perfil.nombre : undefined), colegio: identidad?.nombre ?? null, identidad, area: cartilla.materia ?? undefined, grado: cartilla.grado ? `${cartilla.grado}.°` : undefined };
}

function Celda({ etiqueta, children, ancha }: { etiqueta: string; children?: ReactNode; ancha?: boolean }) {
  return (
    <div className={`plan-celda${ancha ? ' plan-celda--ancha' : ''}`}>
      <span className="plan-celda__et">{etiqueta}</span>
      <span className="plan-celda__val">{children || <span className="plan-raya" aria-label="Por llenar" />}</span>
    </div>
  );
}

function Lista({ items, falta }: { items?: string[]; falta: string }) {
  if (!items?.length) return <span className="plan-falta">{falta}</span>;
  if (items.length === 1) return <Texto t={items[0]} />;
  return (
    <ul>
      {items.map((t, i) => (
        <li key={i}>
          <Texto t={t} />
        </li>
      ))}
    </ul>
  );
}

/**
 * `otros`: los materiales del tema según el índice, para saber qué se proyecta y qué se imprime; `temaId` arma
 * el enlace al telón. Sin ellos, cada recurso abre su hoja.
 */
export function FormatoPlaneador({ material: original, nombreTema, rutaMaterial, impreso, otros, temaId }: { material: Material; nombreTema: string; rutaMaterial?: (id: string) => string; impreso?: boolean; otros?: EntradaTema['materiales']; temaId?: string }) {
  const quien = useQuien();
  const duracion = useDuracion();
  const material = original.duracionFija ? original : ajustarDuracion(original, duracion);
  const { docente, colegio, identidad, area, grado } = quien;
  const color1 = identidad?.color_1 ?? COLOR_1;
  const color2 = identidad?.color_2 ?? COLOR_2;
  const ref = material.referentes ?? {};
  const rotulos = rotulosReferentes(ref);
  const apoyos = apoyosDe(ref.area ?? area);
  const momentos = material.bloques.filter((b): b is Momento => b.tipo === 'momento');
  const fase = fases(momentos);
  const filas = momentos.map((m, i) => ({ m, fase: fase[i] })).filter(({ m }) => !vacio(m));
  const transiciones = momentos.filter(vacio).reduce((a, m) => a + m.minutos, 0);
  const total = momentos.reduce((a, m) => a + m.minutos, 0);
  const observaciones = material.bloques.filter((b) => b.tipo === 'parrafo') as Extract<Bloque, { tipo: 'parrafo' }>[];
  const notas = material.bloques.find((b) => b.tipo === 'nota') as Extract<Bloque, { tipo: 'nota' }> | undefined;

  // Enlaces efectivos de un momento: conserva los del contenido y completa recursos del tema que
  // el momento nombra (lista de cotejo del reto, juego proyectado o tarjetas) sin inventar texto.
  const enlacesDe = (m: Momento): EnlaceMaterial[] => {
    const lista = m.enlaces ? [...m.enlaces] : [];
    if (!otros || !temaId) return lista;
    const tiene = (id: string) => lista.some((x) => x.id === id);
    const t = `${m.momento} ${m.material} ${m.sinProyector}`.toLowerCase();
    const prueba = otros.find((x) => x.tipo === 'prueba');
    const laminas = otros.find((x) => x.tipo === 'laminas');
    if (/lista de cotejo/.test(t) && prueba && !tiene(prueba.id)) {
      lista.push({ id: prueba.id, texto: 'Lista de cotejo' });
    }
    if (/juego (de la sala|proyectado|memory)/.test(t) && laminas) {
      const idAct = idHojaActividad(temaId, 'proyectado');
      if (!tiene(idAct) && !lista.some((x) => x.id === laminas.id)) {
        lista.push({ id: idAct, texto: 'Hoja: Juego proyectado' });
      }
    }
    if (lista.length === 0 && /tarjetas|lámina/.test(t) && laminas) {
      lista.push({ id: laminas.id, texto: 'Láminas' });
    }
    return lista;
  };

  // Cada paso abre su recurso sin salir a buscarlo: lo que se proyecta, al telón; lo demás, a su hoja.
  const enlaces = (m: Momento) => {
    const lista = enlacesDe(m);
    if (!lista.length) return null;
    if (impreso)
      return (
        <span className="mat-chips">
          {lista.map((e) => (
            <span key={e.id} className="mat-chip">
              {e.texto}
            </span>
          ))}
        </span>
      );
    return (
      <span className="plan-recursos">
        {lista.flatMap((e) => {
          const esActividad = esHojaActividad(e.id);
          const otro = otros?.find((x) => x.id === e.id);
          const nombre = e.texto.toLowerCase();
          const proyectar =
            temaId && (esActividad || (otro && otro.proyectar !== 'no')) ? `/proyectar/${temaId}/${e.id}` : undefined;
          const hoja = rutaMaterial ? rutaMaterial(e.id) : undefined;
          if (!esActividad && otros && !otro)
            return [
              <span key={e.id} className="plan-recurso plan-recurso--falta">
                {e.texto}: aquí irá
              </span>,
            ];
          // Hoja generada de actividad o material de papel: primero imprimir y también proyectar.
          if (esActividad || otro?.tipo === 'ficha' || otro?.tipo === 'casa')
            return [
              hoja && (
                <Enlace key={e.id} ruta={hoja} className="plan-recurso">
                  <Icono nombre="imprimir" />
                  Imprimir {nombre}
                </Enlace>
              ),
              proyectar && (
                <Enlace key={`${e.id}-p`} ruta={proyectar} className="plan-recurso plan-recurso--proyectar">
                  <Icono nombre="proyectar" />
                  Proyectar {nombre}
                </Enlace>
              ),
            ];
          if (proyectar)
            return [
              <Enlace key={e.id} ruta={proyectar} className="plan-recurso plan-recurso--proyectar">
                <Icono nombre="proyectar" />
                Proyectar {nombre}
              </Enlace>,
            ];
          return [
            hoja && (
              <Enlace key={e.id} ruta={hoja} className="plan-recurso">
                <Icono nombre="documento" />
                Abrir {nombre}
              </Enlace>
            ),
          ];
        })}
      </span>
    );
  };

  // En el celular se da la clase: abre con el guion corto; el formato completo queda a un toque.
  // Quien coordina revisa la planeación entera, así que siempre abre el formato completo.
  const revisa = useContext(DocenteDelPlan) !== undefined;
  const [modoGuion, setModoGuion] = useState(() => !impreso && !revisa && matchMedia('(max-width: 699px)').matches);
  const [hechos, setHechos] = useState<Record<number, boolean>>({});
  const [pasoTimer, setPasoTimer] = useState<{ idx: number; titulo: string; baseSeg: number } | null>(null);
  const [restanteSeg, setRestanteSeg] = useState(0);
  const [corriendo, setCorriendo] = useState(false);
  const finRef = useRef(0);

  useEffect(() => {
    if (!corriendo) return;
    const id = window.setInterval(() => {
      const falta = Math.max(0, Math.ceil((finRef.current - Date.now()) / 1000));
      setRestanteSeg(falta);
      if (falta <= 0) setCorriendo(false);
    }, 250);
    return () => window.clearInterval(id);
  }, [corriendo]);

  const iniciarTimerPaso = (idx: number, titulo: string, minutos: number) => {
    const seg = Math.max(60, Math.round(minutos * 60));
    setPasoTimer({ idx, titulo, baseSeg: seg });
    setRestanteSeg(seg);
    finRef.current = Date.now() + seg * 1000;
    setCorriendo(true);
  };

  const alternarTimer = () => {
    if (!pasoTimer) return;
    if (corriendo) {
      setCorriendo(false);
    } else {
      const base = restanteSeg > 0 ? restanteSeg : pasoTimer.baseSeg;
      setRestanteSeg(base);
      finRef.current = Date.now() + base * 1000;
      setCorriendo(true);
    }
  };

  const sumar30Seg = () => {
    if (!pasoTimer) return;
    const nuevo = restanteSeg + 30;
    setRestanteSeg(nuevo);
    if (corriendo) finRef.current = Date.now() + nuevo * 1000;
  };

  const reiniciarTimer = () => {
    if (!pasoTimer) return;
    setCorriendo(false);
    setRestanteSeg(pasoTimer.baseSeg);
  };

  const formatoTiempo = (seg: number) => {
    const m = Math.floor(seg / 60);
    const s = seg % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const totalHechos = filas.reduce((acc, _, i) => acc + (hechos[i] ? 1 : 0), 0);

  return (
    <div className="plan-formato" style={{ '--plan-color-1': color1, '--plan-color-2': color2, '--plan-tinta-1': tintaSobre(color1) } as CSSProperties}>
      {!impreso && (
        <div className="plan-acciones no-imprimir">
          {!original.duracionFija && (
            <div className="plan-duracion" role="group" aria-label="Duración de la clase">
              <span className="plan-duracion__et">Duración</span>
              {DURACIONES.map((d) => (
                <button key={d} type="button" className="boton boton--secundario" aria-pressed={duracion === d} onClick={() => elegirDuracion(d)}>
                  {d} min
                </button>
              ))}
            </div>
          )}
          <div className="plan-acciones__der">
            {filas.length > 0 && (
              <div className="plan-vista-toggle" role="group" aria-label="Modo de vista del planeador">
                <button
                  type="button"
                  className={`plan-vista-btn${!modoGuion ? ' plan-vista-btn--activo' : ''}`}
                  aria-pressed={!modoGuion}
                  onClick={() => setModoGuion(false)}
                >
                  Formato completo
                </button>
                <button
                  type="button"
                  className={`plan-vista-btn${modoGuion ? ' plan-vista-btn--activo' : ''}`}
                  aria-pressed={modoGuion}
                  onClick={() => setModoGuion(true)}
                >
                  <Icono nombre="reloj" tam={18} />
                  Guion de bolsillo
                </button>
              </div>
            )}
            <Boton icono="descargar" onClick={() => void import('./word').then((w) => w.descargarPlaneador({ material: { ...material, referentes: ref }, nombreTema, docente, colegio, identidad, area: ref.area ?? area, grado: ref.grado ?? grado }))}>
              Descargar en Word
            </Boton>
          </div>
        </div>
      )}

      {!impreso && modoGuion && (
        <section className="plan-guion no-imprimir" aria-label="Guion de bolsillo de la clase">
          <div className="plan-guion__resumen">
            <div>
              <p className="meta">
                Pasos listos: {totalHechos} de {filas.length} · {total} min en total
              </p>
            </div>
            {totalHechos > 0 && (
              <Boton variante="texto" onClick={() => setHechos({})}>
                Reiniciar pasos
              </Boton>
            )}
          </div>

          {pasoTimer && (
            <div className={`plan-guion__timer${restanteSeg === 0 && !corriendo ? ' plan-guion__timer--listo' : ''}`} role="region" aria-label="Temporizador del bloque">
              <div className="plan-guion__timer-info">
                <span className="meta">Bloque en curso</span>
                <strong>{pasoTimer.titulo}</strong>
              </div>
              <div className="plan-guion__timer-reloj" aria-live="off">
                {formatoTiempo(restanteSeg)}
              </div>
              {restanteSeg === 0 && !corriendo && (
                <p className="plan-guion__timer-fin" role="status">
                  Tiempo del bloque cumplido.
                </p>
              )}
              <div className="plan-guion__timer-acciones">
                <Boton variante="primario" icono="reloj" onClick={alternarTimer}>
                  {corriendo ? 'Pausar' : restanteSeg === 0 ? 'Repetir' : 'Reanudar'}
                </Boton>
                <Boton variante="secundario" onClick={sumar30Seg}>
                  +30 s
                </Boton>
                <Boton variante="secundario" onClick={reiniciarTimer}>
                  Reiniciar
                </Boton>
                <Boton variante="texto" onClick={() => { setCorriendo(false); setPasoTimer(null); }}>
                  Cerrar
                </Boton>
              </div>
            </div>
          )}

          <ol className="plan-guion__lista">
            {filas.map(({ m, fase: f }, i) => {
              const { titulo, cuerpo } = partes(m);
              const listo = Boolean(hechos[i]);
              const enTimer = pasoTimer?.idx === i;
              return (
                <li
                  key={i}
                  className={`plan-guion__paso plan-guion__paso--${f}${listo ? ' plan-guion__paso--hecho' : ''}${enTimer ? ' plan-guion__paso--activo' : ''}`}
                >
                  <div className="plan-guion__paso-cabeza">
                    <span className="plan-guion__fase">{NOMBRE_FASE[f]}</span>
                    <span className="plan-guion__min">{m.minutos} min</span>
                  </div>
                  <h4 className="plan-guion__titulo">{titulo}</h4>
                  {cuerpo && (
                    <p className="plan-guion__cuerpo">
                      <Texto t={enMayuscula(cuerpo)} />
                    </p>
                  )}
                  {i === 0 && ref.rutina && (
                    <p className="plan-guion__cuerpo">
                      <strong>Para empezar:</strong> “{ref.rutina}”
                    </p>
                  )}
                  {(m.enlaces?.length || m.material) && (
                    <div className="plan-guion__recursos">
                      {enlaces(m)}
                      {m.material && <span className="plan-material">{m.material}</span>}
                    </div>
                  )}
                  {(m.observar || m.sinProyector) && (
                    <details className="plan-guion__detalles">
                      <summary>Qué observar y opción sin proyector</summary>
                      {m.observar && (
                        <p>
                          <strong>Qué observar:</strong> {m.observar}
                        </p>
                      )}
                      {m.sinProyector && (
                        <p>
                          <strong>Sin proyector:</strong> {m.sinProyector}
                        </p>
                      )}
                    </details>
                  )}
                  <div className="plan-guion__botones">
                    <button
                      type="button"
                      className={`boton ${listo ? 'boton--primario' : 'boton--secundario'}`}
                      aria-pressed={listo}
                      onClick={() => setHechos((prev) => ({ ...prev, [i]: !prev[i] }))}
                    >
                      <Icono nombre="marca" tam={18} />
                      {listo ? 'Hecho' : 'Marcar'}
                    </button>
                    <button
                      type="button"
                      className="boton boton--secundario"
                      onClick={() => iniciarTimerPaso(i, titulo, m.minutos)}
                    >
                      <Icono nombre="reloj" tam={18} />
                      Temporizador
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      <div className={!impreso && modoGuion ? 'plan-institucional plan-institucional--oculto-pantalla' : 'plan-institucional'}>
      <div className="plan-membrete">
        {identidad?.escudo ? <img src={identidad.escudo} alt="" className="plan-membrete__escudo" /> : <span className="plan-membrete__escudo plan-membrete__escudo--hueco">Escudo</span>}
        <div className="plan-membrete__texto">
          <span className="plan-membrete__colegio">{colegio || 'Institución educativa'}</span>
          <span className="plan-membrete__titulo">Planeador de clase</span>
        </div>
      </div>
      <div className="plan-cab" role="group" aria-label="Datos de la clase">
        <Celda etiqueta="Institución">{colegio}</Celda>
        <Celda etiqueta="Docente">{docente}</Celda>
        <Celda etiqueta="Área">{ref.area ?? area}</Celda>
        <Celda etiqueta="Grado">{ref.grado ?? grado}</Celda>
        <Celda etiqueta="Grupo" />
        <Celda etiqueta="Fecha" />
        <Celda etiqueta="Tema">{nombreTema}</Celda>
        <Celda etiqueta="Duración">
          {total} min{transiciones ? ` (incluye ${transiciones} de transiciones)` : ''}
        </Celda>
        <Celda etiqueta="Clase" ancha>
          {material.titulo}
        </Celda>
      </div>

      {/* Sin referentes en el contenido: en pantalla no se muestran casillas vacías; en papel quedan para llenar a mano. */}
      <table className={`plan-ref${ref.dba?.length || ref.ebc?.length || ref.desempenos?.length ? '' : ' plan-ref--vacia'}`}>
        <tbody>
          <tr>
            <th scope="row">{rotulos.dba}</th>
            <td>
              <Lista items={ref.dba} falta="" />
            </td>
          </tr>
          <tr>
            <th scope="row">{rotulos.ebc}</th>
            <td>
              <Lista items={ref.ebc} falta="" />
            </td>
          </tr>
          <tr>
            <th scope="row">Desempeños</th>
            <td>
              <Lista items={ref.desempenos} falta="" />
            </td>
          </tr>
          {ref.integral && (
            <tr>
              <th scope="row">Formación integral</th>
              <td>{ref.integral}</td>
            </tr>
          )}
        </tbody>
      </table>
      {ref.fuente && <p className="plan-fuente">Fuente: {ref.fuente}</p>}

      <table className="plan-clase">
        <caption>Momentos de la clase</caption>
        <thead>
          <tr>
            <th scope="col">Momento</th>
            <th scope="col">Tiempo</th>
            <th scope="col">Actividades</th>
            <th scope="col">Recursos</th>
            <th scope="col">Evaluación: qué observar</th>
            <th scope="col">Sin proyector</th>
          </tr>
        </thead>
        <tbody>
          {filas.map(({ m, fase: f }, i) => {
            const { titulo, cuerpo, punto } = partes(m);
            const nueva = i === 0 || filas[i - 1].fase !== f;
            const cuantas = filas.filter((x) => x.fase === f).length;
            return (
              <tr key={i} className={`plan-fila plan-fila--${f}${nueva ? ' plan-fila--abre' : ''}`}>
                {nueva && (
                  <th scope="rowgroup" rowSpan={cuantas} className="plan-fase">
                    {NOMBRE_FASE[f]}
                  </th>
                )}
                <td className="plan-min" data-etiqueta="Tiempo">
                  {m.minutos} min
                </td>
                <td data-etiqueta="Actividades">
                  <strong>{titulo}</strong>
                  {cuerpo && (
                    <>
                      {punto ? '. ' : /^[:;,.]/.test(cuerpo) ? '' : ' '}
                      <Texto t={cuerpo} />
                    </>
                  )}
                  {i === 0 && ref.rutina && <span className="plan-rutina"> <strong>Para empezar:</strong> “{ref.rutina}”</span>}
                </td>
                <td data-etiqueta="Recursos">
                  {enlaces(m)}
                  {m.material && <span className="plan-material">{m.material}</span>}
                </td>
                <td data-etiqueta="Evaluación: qué observar">{m.observar}</td>
                <td data-etiqueta="Sin proyector" className="plan-sin">{m.sinProyector}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <table className="plan-ref plan-pie">
        <tbody>
          {observaciones.length > 0 && (
            <tr>
              <th scope="row">Observaciones</th>
              <td>
                {observaciones.map((o, i) => (
                  <p key={i}>
                    <Texto t={o.texto} />
                  </p>
                ))}
              </td>
            </tr>
          )}
          <tr>
            <th scope="row">{apoyos.length ? TITULO_APOYOS : 'Adaptaciones (ritmos y necesidades educativas)'}</th>
            <td>
              {apoyos.length > 0 && <Lista items={apoyos} falta="" />}
              <span className="plan-raya" />
            </td>
          </tr>
          <tr>
            <th scope="row">{notas?.etiqueta ?? 'Notas del docente'}</th>
            <td>
              <span className="plan-raya" />
              <span className="plan-raya" />
            </td>
          </tr>
          <tr>
            <th scope="row">Firma del docente</th>
            <td>
              <span className="plan-raya" />
            </td>
          </tr>
        </tbody>
      </table>
      </div>
    </div>
  );
}
