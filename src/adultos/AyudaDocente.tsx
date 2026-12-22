// Ayuda del docente (/docente/ayuda): guía imprimible en PDF, inicio en 4 pasos
// y preguntas frecuentes de Goma con buscador que funciona sin conexión.
import { useEffect, useMemo, useState } from 'react';
import './ayuda.css';
import { Boton, Encabezado, HojaLateral, TableroWidgets, Vacio, Widget } from './base';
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
  const [hoja, setHoja] = useState<'pasos' | 'faq' | 'contacto' | null>(null);
  const [casoActivo, setCasoActivo] = useState<CasoSalon | null>(null);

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

  return (
    <>
      <Encabezado titulo="Ayuda" ilustracion="ayuda" />

      <TableroWidgets label="Centro de ayuda">
        <Widget
          cols={3}
          ilustracion="ayuda"
          icono="documento"
          arteGrande
          titulo="Guía rápida (PDF)"
          linea={estadoPdf === 'error' ? 'No disponible en este momento' : 'Resumen de dos páginas para imprimir'}
          pie={
            estadoPdf === 'error' ? (
              <Boton variante="secundario" icono="descargar" disabled>
                No disponible
              </Boton>
            ) : (
              <div className="acciones">
                <a className="boton boton--primario" href={URL_GUIA} target="_blank" rel="noopener">
                  <Icono nombre="documento" />
                  Abrir
                </a>
                <a className="boton boton--secundario" href={URL_GUIA} download="guia-docentes.pdf">
                  <Icono nombre="descargar" />
                  PDF
                </a>
              </div>
            )
          }
        />

        <Widget
          cols={3}
          icono="brujula"
          arteGrande
          titulo="Empezar en 4 pasos"
          linea="Grupo, tarjetas, clase e informe"
          alTocar={() => setHoja('pasos')}
        />

        <Widget cols={6} icono="escudo" titulo="Si pasa esto en el salón" linea="Toque un caso para ver la solución">
          <div className="ayuda-salon-grid">
            {casosSalon.map((c) => (
              <button
                key={c.id}
                type="button"
                className="ayuda-caso-btn"
                onClick={() => setCasoActivo(c)}
              >
                <span className="ayuda-caso-btn__icono" aria-hidden="true">
                  <Icono nombre={c.icono} tam={28} />
                </span>
                <span className="ayuda-caso-btn__titulo">{c.titulo}</span>
              </button>
            ))}
          </div>
        </Widget>

        <Widget
          cols={3}
          icono="ayuda"
          arteGrande
          titulo="Preguntas frecuentes"
          linea="Buscador rápido sin internet"
          alTocar={() => setHoja('faq')}
        />

        <Widget
          cols={3}
          icono="buzon"
          arteGrande
          titulo="Contacto"
          linea="Soporte con coordinación o equipo"
          alTocar={() => setHoja('contacto')}
        />
      </TableroWidgets>

      {casoActivo && (
        <HojaLateral titulo={casoActivo.titulo} alCerrar={() => setCasoActivo(null)}>
          <p className="ayuda-salon__solucion">{casoActivo.solucion}</p>
          <div className="acciones">
            <Boton variante="primario" ruta={casoActivo.ruta}>
              {casoActivo.boton}
            </Boton>
          </div>
        </HojaLateral>
      )}

      {hoja === 'pasos' && (
        <HojaLateral titulo="Empezar en 4 pasos" ancha alCerrar={() => setHoja(null)}>
          <div className="ayuda-pasos-hoja">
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
        </HojaLateral>
      )}

      {hoja === 'faq' && (
        <HojaLateral titulo="Preguntas frecuentes" subtitulo="Funciona sin internet" ancha alCerrar={() => setHoja(null)}>
          <div className="ayuda-faq__controles">
            <div className="ayuda-buscar">
              <Icono nombre="buscar" />
              <input
                type="search"
                className="ayuda-buscar__input"
                value={consulta}
                onChange={(e) => setConsulta(e.target.value)}
                placeholder="Buscar: tarjetas, autorización, planear…"
                aria-label="Buscar en las preguntas frecuentes"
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
            <Vacio
              titulo="No se cargaron las preguntas"
              texto={sinRed ? 'Sin conexión y sin copia guardada.' : 'Intente cargar de nuevo.'}
            >
              <Boton variante="primario" onClick={() => setIntentoGuia((v) => v + 1)}>
                Reintentar
              </Boton>
            </Vacio>
          ) : !guia ? (
            <div className="esqueleto-pila" aria-busy="true" aria-label="Cargando preguntas frecuentes">
              <div className="esqueleto esqueleto--linea" />
              <div className="esqueleto esqueleto--linea" />
            </div>
          ) : preguntas.length === 0 ? (
            <Vacio titulo="Sin coincidencias" texto={`No encontramos resultados para «${consulta.trim()}».`} personaje={null}>
              <Boton variante="secundario" onClick={() => setConsulta('')}>
                Ver todas
              </Boton>
            </Vacio>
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
        </HojaLateral>
      )}

      {hoja === 'contacto' && (
        <HojaLateral titulo="Contacto" alCerrar={() => setHoja(null)}>
          <div className="ayuda-contacto-lista">
            <Widget
              icono="colegio"
              titulo="Coordinación del colegio"
              linea="Accesos, grupos archivados y cuentas"
            />
            <Widget
              icono="estrella"
              titulo="Guía de calcomanías"
              linea="Qué reconoce cada calcomanía en clase"
              ruta="/docente/biblioteca/doc/calcomanias"
            />
            <Widget
              icono="documento"
              titulo="Biblioteca docente"
              linea="Pensum, estrategias y recursos"
              ruta="/docente/biblioteca"
            />
          </div>
        </HojaLateral>
      )}
    </>
  );
}
