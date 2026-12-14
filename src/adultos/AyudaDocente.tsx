// Ayuda del docente (/docente/ayuda): guía imprimible en PDF, inicio en 4 pasos
// y preguntas frecuentes de Goma con buscador que funciona sin conexión.
import { useEffect, useMemo, useState } from 'react';
import './ayuda.css';
import { Boton, Encabezado, Fila, Panel, Vacio } from './base';
import { useCarga, useTitulo } from './comun';
import { cargarGrupos } from './docente';
import { buscar, cargarGuia, type Guia } from './goma/Goma';
import { Icono, type NombreIcono } from './Icono';
import { ilustracionTarjeta } from './tarjetas';

const URL_GUIA = `${import.meta.env.BASE_URL}guias/guia-docentes.pdf`;

interface PasoInicio {
  numero: number;
  titulo: string;
  detalle: string;
  ilustracion?: string;
  icono: NombreIcono;
  enlaces: { ruta: string; etiqueta: string; primario?: boolean }[];
}

interface CasoSalon {
  id: string;
  titulo: string;
  solucion: string;
  icono: NombreIcono;
  ruta: string;
  boton: string;
}

export function AyudaDocente({ sinRed }: { sinRed: boolean }) {
  useTitulo('Ayuda');
  const grupos = useCarga(cargarGrupos, 'grupos');
  const primerGrupo = grupos.datos?.[0];

  const [estadoPdf, setEstadoPdf] = useState<'verificando' | 'disponible' | 'error'>('verificando');
  const [guia, setGuia] = useState<Guia | null>(null);
  const [errorGuia, setErrorGuia] = useState(false);
  const [intentoGuia, setIntentoGuia] = useState(0);
  const [consulta, setConsulta] = useState('');
  const [temaActivo, setTemaActivo] = useState<string>('todos');

  useEffect(() => {
    let vivo = true;
    const verificar = async () => {
      try {
        const r = await fetch(URL_GUIA, { method: 'HEAD' });
        const tipo = r.headers.get('content-type') ?? '';
        if (r.ok && !tipo.includes('text/html')) {
          if (vivo) setEstadoPdf('disponible');
          return;
        }
      } catch {
        // Sin red el HEAD puede fallar aunque el PDF esté guardado en caché.
      }
      try {
        const enCache = typeof caches !== 'undefined' ? await caches.match(URL_GUIA) : undefined;
        if (enCache?.ok && !(enCache.headers.get('content-type') ?? '').includes('text/html')) {
          if (vivo) setEstadoPdf('disponible');
          return;
        }
      } catch {
        // Sin acceso a Cache API en este navegador.
      }
      if (vivo) setEstadoPdf('error');
    };
    void verificar();
    return () => {
      vivo = false;
    };
  }, [sinRed]);

  useEffect(() => {
    let vivo = true;
    setErrorGuia(false);
    cargarGuia().then(
      (g) => {
        if (vivo) setGuia(g);
      },
      () => {
        if (vivo) setErrorGuia(true);
      },
    );
    return () => {
      vivo = false;
    };
  }, [intentoGuia]);

  const pasos: PasoInicio[] = [
    {
      numero: 1,
      titulo: 'Cree el grupo y las autorizaciones',
      detalle: 'Escriba los apodos de sus niños y marque las autorizaciones firmadas por las familias.',
      ilustracion: 'grupo',
      icono: 'grupos',
      enlaces: [{ ruta: '/docente/grupos', etiqueta: 'Ir a Grupo', primario: true }],
    },
    {
      numero: 2,
      titulo: 'Imprima tarjetas con QR y PIN',
      detalle: 'Entre a su grupo para sacar las tarjetas de acceso con código QR y clave de imágenes.',
      icono: 'imprimir',
      enlaces: [
        {
          ruta: primerGrupo ? `/docente/grupos/${encodeURIComponent(primerGrupo.id)}/tarjetas` : '/docente/grupos',
          etiqueta: primerGrupo ? `Tarjetas de ${primerGrupo.nombre}` : 'Abrir Grupo',
        },
      ],
    },
    {
      numero: 3,
      titulo: 'Use Hoy y Proyectar en clase',
      detalle: 'Lleve el ritmo del salón desde Hoy y muestre los juegos o láminas en el proyector.',
      ilustracion: 'proyectar',
      icono: 'proyectar',
      enlaces: [
        { ruta: '/docente', etiqueta: 'Ir a Hoy' },
        { ruta: '/proyectar', etiqueta: 'Abrir Proyectar' },
      ],
    },
    {
      numero: 4,
      titulo: 'Revise el avance y saque el informe',
      detalle: 'Consulte el progreso del grupo y descargue las hojas para familias al cerrar el periodo.',
      ilustracion: 'informe',
      icono: 'uso',
      enlaces: [{ ruta: '/docente/informe', etiqueta: 'Ir a Informe' }],
    },
  ];

  const casosSalon: CasoSalon[] = [
    {
      id: 'internet',
      titulo: 'Se cayó el internet',
      solucion: 'El plan de clase, las láminas y el guion de bolsillo siguen funcionando sin señal. Abra su clase desde Hoy y registre el avance cuando vuelva la conexión.',
      icono: 'sinRed',
      ruta: '/docente',
      boton: 'Ir a Hoy',
    },
    {
      id: 'pin',
      titulo: 'Un niño perdió su PIN',
      solucion: 'Entre al grupo, toque el apodo del niño y consulte su tarjeta o cambie la clave al instante. Si está proyectando, mantenga cerrada la cortina de privacidad.',
      icono: 'grupos',
      ruta: primerGrupo ? `/docente/grupos/${encodeURIComponent(primerGrupo.id)}` : '/docente/grupos',
      boton: primerGrupo ? `Ir a ${primerGrupo.nombre}` : 'Ir al grupo',
    },
    {
      id: 'audio',
      titulo: 'No suena el audio',
      solucion: 'Revise el volumen del equipo y toque una vez la pantalla para activar el sonido. Si el parlante falla, cada planeador trae cómo leer las palabras en voz alta.',
      icono: 'sonido',
      ruta: '/docente/planear',
      boton: 'Ver planeadores',
    },
    {
      id: 'proyector',
      titulo: 'No conecta el proyector',
      solucion: 'Use la variante sin proyector del planeador o una estrategia corta de tablero. En la Biblioteca puede filtrar al instante por «Sin proyector».',
      icono: 'proyectar',
      ruta: '/docente/biblioteca/estrategias',
      boton: 'Abrir Biblioteca',
    },
  ];

  const preguntas = useMemo(() => {
    if (!guia) return [];
    const texto = consulta.trim();
    if (texto) {
      return buscar(guia, texto)
        .map((id) => ({ id, nodo: guia.nodos[id] }))
        .filter((x) => Boolean(x.nodo));
    }
    const temas = temaActivo === 'todos' ? guia.temas : guia.temas.filter((t) => t.id === temaActivo);
    const vistos = new Set<string>();
    const lista: { id: string; nodo: Guia['nodos'][string] }[] = [];
    for (const t of temas) {
      for (const id of t.inicio) {
        const nodo = guia.nodos[id];
        if (nodo && !vistos.has(id)) {
          vistos.add(id);
          lista.push({ id, nodo });
        }
      }
    }
    return lista;
  }, [guia, consulta, temaActivo]);

  const arteGuia = ilustracionTarjeta('ayuda');

  return (
    <>
      <Encabezado
        titulo="Ayuda"
        meta="Guía rápida para imprimir, primeros pasos y preguntas frecuentes de Goma"
        ilustracion="ayuda"
      />

      {/* Bloque a) Guía para imprimir */}
      <Panel titulo="Guía para imprimir">
        {estadoPdf === 'error' ? (
          <div className="ayuda-guia ayuda-guia--desactivada" aria-disabled="true">
            <div className="ayuda-guia__principal">
              <span className="ayuda-guia__arte" aria-hidden="true">
                <Icono nombre="documento" tam={30} />
              </span>
              <span className="ayuda-guia__texto">
                <span className="ayuda-guia__titulo">Guía rápida para docentes (PDF)</span>
                <span className="meta">La guía no se pudo abrir en este momento.</span>
              </span>
            </div>
            <div className="ayuda-guia__acciones">
              <Boton variante="secundario" icono="descargar" disabled>
                Guía no disponible
              </Boton>
            </div>
          </div>
        ) : (
          <div className="ayuda-guia">
            <a className="ayuda-guia__principal" href={URL_GUIA} target="_blank" rel="noopener">
              <span className="ayuda-guia__arte" aria-hidden="true">
                {arteGuia ? (
                  <img src={arteGuia} alt="" width={60} height={60} loading="lazy" decoding="async" />
                ) : (
                  <Icono nombre="documento" tam={30} />
                )}
              </span>
              <span className="ayuda-guia__texto">
                <span className="ayuda-guia__titulo">Guía rápida para docentes (PDF)</span>
                <span className="meta">Resumen imprimible de dos páginas sobre grupos, tarjetas, clase e informes</span>
              </span>
              <span className="ayuda-guia__flecha" aria-hidden="true">
                <Icono nombre="siguiente" />
              </span>
            </a>
            <div className="ayuda-guia__acciones">
              <a className="boton boton--primario" href={URL_GUIA} target="_blank" rel="noopener">
                <Icono nombre="documento" />
                Abrir guía
              </a>
              <a className="boton boton--secundario" href={URL_GUIA} download="guia-docentes.pdf">
                <Icono nombre="descargar" />
                Descargar PDF
              </a>
            </div>
          </div>
        )}
      </Panel>

      {/* Bloque b) Si pasa esto en el salón */}
      <section className="seccion-tarjetas" id="si-pasa-en-el-salon" aria-labelledby="ayuda-salon-titulo">
        <div className="seccion-tarjetas__cabeza">
          <div>
            <h2 id="ayuda-salon-titulo">Si pasa esto en el salón</h2>
            <p className="meta">Soluciones rápidas para resolver imprevistos durante la clase</p>
          </div>
        </div>
        <div className="ayuda-salon">
          {casosSalon.map((c) => (
            <article key={c.id} className="ayuda-salon__tarjeta">
              <div className="ayuda-salon__cabeza">
                <span className="ayuda-salon__icono" aria-hidden="true">
                  <Icono nombre={c.icono} tam={24} />
                </span>
                <h3 className="ayuda-salon__titulo">{c.titulo}</h3>
              </div>
              <p className="ayuda-salon__solucion">{c.solucion}</p>
              <div className="ayuda-salon__acciones">
                <Boton variante="secundario" ruta={c.ruta}>
                  {c.boton}
                </Boton>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bloque c) Cómo empezar en 4 pasos */}
      <section className="seccion-tarjetas" id="primeros-pasos" aria-labelledby="ayuda-pasos-titulo">
        <div className="seccion-tarjetas__cabeza">
          <div>
            <h2 id="ayuda-pasos-titulo">Cómo empezar en 4 pasos</h2>
            <p className="meta">Siga este orden para poner en marcha su grupo desde el primer día</p>
          </div>
        </div>
        <div className="ayuda-pasos">
          {pasos.map((p) => {
            const arte = ilustracionTarjeta(p.ilustracion);
            return (
              <article key={p.numero} className="ayuda-paso">
                <div className="ayuda-paso__cabeza">
                  <span className="ayuda-paso__num" aria-label={`Paso ${p.numero}`}>
                    {p.numero}
                  </span>
                  <span className={arte ? 'ayuda-paso__arte' : 'ayuda-paso__arte ayuda-paso__arte--icono'} aria-hidden="true">
                    {arte ? (
                      <img src={arte} alt="" width={52} height={52} loading="lazy" decoding="async" />
                    ) : (
                      <Icono nombre={p.icono} tam={26} />
                    )}
                  </span>
                </div>
                <h3 className="ayuda-paso__titulo">{p.titulo}</h3>
                <p className="ayuda-paso__detalle">{p.detalle}</p>
                <div className="ayuda-paso__acciones">
                  {p.enlaces.map((e) => (
                    <Boton key={e.ruta} variante={e.primario ? 'primario' : 'secundario'} ruta={e.ruta}>
                      {e.etiqueta}
                    </Boton>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bloque d) Calcomanías: qué reconocen */}
      <Panel titulo="Calcomanías: qué reconocen">
        <p className="sec">
          Las calcomanías reconocen conductas concretas en clase y, una vez entregadas, nunca se quitan. En el juego del niño las estelas son otra cosa: recompensas que desbloquea al practicar por su cuenta.
        </p>
        <div className="ayuda-calcomanias">
          <div className="ayuda-calcomania">
            <strong>Participar</strong>
            <p className="meta">Cuando el niño levanta la mano, opina o intenta responder aunque se equivoque.</p>
          </div>
          <div className="ayuda-calcomania">
            <strong>Colaborar</strong>
            <p className="meta">Cuando trabaja bien en parejas o equipo y ayuda a sacar adelante la actividad.</p>
          </div>
          <div className="ayuda-calcomania">
            <strong>Buen compañero</strong>
            <p className="meta">Cuando escucha con respeto, comparte o acompaña a quien lo necesita.</p>
          </div>
          <div className="ayuda-calcomania">
            <strong>Superación</strong>
            <p className="meta">Cuando insiste en un reto difícil y da un paso más respecto a sí mismo.</p>
          </div>
        </div>
        <div className="acciones">
          <Boton variante="secundario" icono="estrella" ruta="/docente/biblioteca/doc/calcomanias">
            Leer la guía completa de calcomanías
          </Boton>
        </div>
      </Panel>

      {/* Bloque e) Preguntas frecuentes de Goma */}
      <Panel titulo="Preguntas frecuentes de Goma" fin={<span className="meta">Funciona sin internet</span>} filas>
        <div className="panel__relleno ayuda-faq__controles">
          <div className="ayuda-buscar">
            <Icono nombre="buscar" />
            <input
              type="search"
              className="ayuda-buscar__input"
              value={consulta}
              onChange={(e) => setConsulta(e.target.value)}
              placeholder="Buscar una duda: tarjetas, autorización, planear, nota…"
              aria-label="Buscar en las preguntas frecuentes de Goma"
            />
            {consulta && (
              <button
                type="button"
                className="ayuda-buscar__limpiar"
                aria-label="Borrar búsqueda"
                onClick={() => setConsulta('')}
              >
                <Icono nombre="cerrar" />
              </button>
            )}
          </div>

          {guia && !consulta.trim() && (
            <div className="ayuda-temas" role="group" aria-label="Filtrar preguntas por tema">
              <button
                type="button"
                className="ayuda-tema"
                aria-pressed={temaActivo === 'todos'}
                onClick={() => setTemaActivo('todos')}
              >
                Todas
              </button>
              {guia.temas.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="ayuda-tema"
                  aria-pressed={temaActivo === t.id}
                  onClick={() => setTemaActivo(t.id)}
                >
                  {t.nombre}
                </button>
              ))}
            </div>
          )}
        </div>

        {errorGuia ? (
          <div className="panel__relleno">
            <Vacio
              titulo="No se cargaron las preguntas frecuentes"
              texto={
                sinRed
                  ? 'No hay conexión en este momento y las preguntas todavía no están guardadas en este aparato, así que intente de nuevo cuando vuelva la señal.'
                  : 'No pudimos abrir las preguntas frecuentes de Goma en este momento, así que intente cargarlas de nuevo.'
              }
            >
              <Boton variante="primario" onClick={() => setIntentoGuia((v) => v + 1)}>
                Reintentar
              </Boton>
            </Vacio>
          </div>
        ) : !guia ? (
          <div className="panel__relleno esqueleto-pila" aria-busy="true" aria-label="Cargando preguntas frecuentes">
            <div className="esqueleto esqueleto--linea" />
            <div className="esqueleto esqueleto--linea" />
            <div className="esqueleto esqueleto--linea" />
          </div>
        ) : preguntas.length === 0 ? (
          <div className="panel__relleno">
            <Vacio
              titulo="No encontramos esa pregunta"
              texto={`No hay coincidencias con «${consulta.trim()}», así que pruebe con otra palabra como tarjetas, planear, proyectar o informe.`}
              personaje={null}
            >
              <Boton variante="secundario" onClick={() => setConsulta('')}>
                Ver todas las preguntas
              </Boton>
            </Vacio>
          </div>
        ) : (
          <div className="ayuda-faq">
            {preguntas.map(({ id, nodo }) => (
              <details key={id} className="ayuda-faq__item">
                <summary className="ayuda-faq__pregunta">
                  <span>{nodo.pregunta}</span>
                  <span className="ayuda-faq__flecha" aria-hidden="true">
                    <Icono nombre="siguiente" />
                  </span>
                </summary>
                <div className="ayuda-faq__cuerpo">
                  {nodo.respuesta.map((parrafo, idx) => (
                    <p key={idx}>{parrafo}</p>
                  ))}
                  {nodo.ir && (
                    <Boton variante="secundario" ruta={nodo.ir.ruta}>
                      {nodo.ir.etiqueta}
                    </Boton>
                  )}
                </div>
              </details>
            ))}
          </div>
        )}
      </Panel>

      <Panel titulo="Otros accesos útiles" filas>
        <Fila ruta="/docente/biblioteca" icono="documento" titulo="Biblioteca" detalle="Pensum del año, recursos por tema, estrategias y fundamentación" />
        <Fila ruta="/docente/grupos" icono="grupos" titulo="Mis grupos" detalle="Administrar niños, autorizaciones, tarjetas y grupos archivados" />
      </Panel>
    </>
  );
}
