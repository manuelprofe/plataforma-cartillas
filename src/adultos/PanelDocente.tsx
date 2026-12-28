// Docente (esqueleto §2, tanda 4): Mis grupos, un Grupo (código, niños, autorización, PIN,
// personaje, archivar) y Dar estrellas. Lo imprimible vive en Imprimibles.tsx.
// Mis grupos nunca muestra apodos; solo el grupo y las estrellas los muestran, y ambos
// van detrás de la cortina si se proyectó hace poco desde este aparato.
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import './docente.css';
import { navegar } from '../navegacion';
import { AvisoEncabezado, Boton, claveMateria, Encabezado, Enlace, EtiquetaMateria, HojaLateral, Panel, RejillaTarjetas, TableroWidgets, TarjetaNav, Vacio, Widget } from './base';
import { Campo, CampoOpciones, Cargado, Confirmar, textoAccion, useCarga, useTitulo } from './comun';
import { agregarNinos, apodosDe, cambiarPin, cargarGrupos, cartillaDeGrupo, cargarNinos, cargarPaquete, crearMiGrupo, GRADOS, hoyCo, pinDe, ponerAutorizacion, ponerPersonaje, reconocidosHoy, archivarNino, archivarGrupo, gruposArchivados, URL_PUBLICA, type GrupoDoc, type Nino, type Paquete } from './docente';
import { Cara, ConCortina, fechaCorta, useAhora } from './docenteComun';
import { darEstrellas, deshacer, olvidarRechazo, useCola, type Motivo } from './estrellas';
import { Calcomania } from '../Calcomania';
import { Icono } from './Icono';
import { Tarjetas, ListaEstrellas, desmarcarTarjetaImpresa, tarjetaImpresa } from './Imprimibles';
import { AvanceGrupo } from './tablero/AvanceGrupo';
import { InformePeriodo } from './tablero/Informe';
import { TareasGrupo } from './PanelTareas';
import { PanelMiDia } from './PanelMiDia';
import { PanelAsistencia } from './PanelAsistencia';
import { PanelNotas } from './PanelNotas';
import { BitacoraNino } from './BitacoraNino';
import { RefuerzoNino, RefuerzosGrupo } from './RefuerzoNino';
import { PiarNino } from './PiarNino';
import { materiaPorCartilla } from './registro';
import { ControlMultigrado } from './Multigrado';
import { resumenGradosGrupo, soloTransicion, useMapaMultigrado } from './gradosGrupo';

const SIN_INTERNET = 'Necesita internet';

const rutaGrupo = (id: string, sub = '') => `/docente/grupos/${encodeURIComponent(id)}${sub}`;

function Rechazo({ texto }: { texto: string }) {
  return (
    <p className="nota" role="alert">
      {texto} <Boton variante="texto" onClick={olvidarRechazo}>Entendido</Boton>
    </p>
  );
}

// ---------------------------------------------------------------- Mis grupos

function normalizarTexto(texto: string): string {
  return texto
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function EsqueletoGrupos() {
  return (
    <div className="esqueleto-pila" aria-busy="true" aria-label="Cargando grupos">
      <div className="esqueleto-rejilla">
        <div className="esqueleto esqueleto--tarjeta" />
        <div className="esqueleto esqueleto--tarjeta" />
      </div>
    </div>
  );
}

export function MisGrupos({ sinRed }: { sinRed: boolean }) {
  useTitulo('Grupo');
  const grupos = useCarga(cargarGrupos, 'grupos');
  const mapaMulti = useMapaMultigrado();
  const [mostrarCrear, setMostrarCrear] = useState(false);

  return (
    <>
      <Encabezado titulo="Mis grupos" ilustracion="grupo" />
      <Cargado carga={grupos} esqueleto={<EsqueletoGrupos />}>
        {(lista) => {
          const colsGrupo = lista.length <= 1 ? 3 : 2;
          return (
            <>
              {lista.length === 0 ? (
                <TableroWidgets label="Crear primer grupo">
                  <Widget
                    cols={6}
                    ilustracion="grupo"
                    icono="grupos"
                    arteGrande
                    titulo="Cree su primer grupo"
                    linea="Cree el código del salón en un minuto."
                    pie={
                      <Boton
                        variante="primario"
                        icono="crear"
                        onClick={() => setMostrarCrear(true)}
                      >
                        Crear grupo
                      </Boton>
                    }
                  >
                    <ol className="grupo-pasos" aria-label="Tres pasos para empezar">
                      <li className="grupo-pasos__item">
                        <span className="grupo-pasos__icono" aria-hidden="true">
                          <Icono nombre="crear" tam={26} />
                        </span>
                        <strong>Crear</strong>
                      </li>
                      <li className="grupo-pasos__item">
                        <span className="grupo-pasos__icono" aria-hidden="true">
                          <Icono nombre="companero" tam={26} />
                        </span>
                        <strong>Agregar niños</strong>
                      </li>
                      <li className="grupo-pasos__item">
                        <span className="grupo-pasos__icono" aria-hidden="true">
                          <Icono nombre="imprimir" tam={26} />
                        </span>
                        <strong>Imprimir tarjetas</strong>
                      </li>
                    </ol>
                    <p className="grupo-nota-coordinador">Si su coordinación ya le asignó un grupo, solicítelo para que aparezca aquí, y si no, puede crearlo usted mismo en un minuto.</p>
                  </Widget>
                </TableroWidgets>
              ) : (
                <TableroWidgets label="Mis grupos">
                  {lista.map((g) => {
                    const mat = claveMateria(cartillaDeGrupo(g));
                    return (
                      <Widget
                        key={g.id}
                        cols={colsGrupo}
                        materia={mat}
                        suave
                        ilustracion="grupo"
                        icono="grupos"
                        etiqueta={<EtiquetaMateria materia={mat} texto={resumenGradosGrupo(g, mapaMulti)} />}
                        titulo={g.nombre}
                        dato={<span className="grupo-widget__codigo">{g.codigo}</span>}
                        linea={`${g.ninos} ${g.ninos === 1 ? 'niño' : 'niños'}`}
                        pie={
                          <Boton variante="primario" ruta={rutaGrupo(g.id)}>
                            Abrir
                          </Boton>
                        }
                      />
                    );
                  })}
                  <Widget
                    cols={colsGrupo}
                    className="grupo-widget-crear"
                    icono="crear"
                    titulo="Crear grupo"
                    linea="Nuevo salón con código propio"
                    alTocar={() => setMostrarCrear(true)}
                  />
                </TableroWidgets>
              )}
              <Archivados sinRed={sinRed} alCambiar={grupos.recargar} />
              {mostrarCrear && (
                <HojaLateral
                  titulo="Crear grupo"
                  subtitulo="Genera el código para sus niños"
                  alCerrar={() => setMostrarCrear(false)}
                >
                  <FormGrupo sinRed={sinRed} />
                </HojaLateral>
              )}
            </>
          );
        }}
      </Cargado>
    </>
  );
}

/** Grupos archivados: ya no dejan entrar, pero su avance sigue disponible en solo lectura y se pueden traer de vuelta. */
function Archivados({ sinRed, alCambiar }: { sinRed: boolean; alCambiar: () => void }) {
  const archivados = useCarga(gruposArchivados, 'grupos-archivados');
  const [error, setError] = useState<string>();
  const lista = (archivados.datos ?? []).filter((g) => g.archivado_en);
  if (!lista.length) return null;
  return (
    <Panel titulo="Grupos archivados" filas>
      <ul className="lista">
        {lista.map((g) => (
          <li key={g.id} className="item archivado">
            <span className="item__texto">
              <strong>{g.nombre}</strong>
              <span className="meta">
                {g.grado === 'Preescolar' ? g.grado : `Grado ${g.grado}`} · archivado el {fechaCorta(g.archivado_en.slice(0, 10))}
              </span>
            </span>
            <div className="item__acciones">
              <Boton icono="uso" ruta={rutaGrupo(g.id, '/avance')}>
                Ver avance
              </Boton>
              <Boton icono="documento" ruta={rutaGrupo(g.id, '/informe')}>
                Informe de periodo
              </Boton>
              <Boton
                disabled={sinRed}
                onClick={() =>
                  void archivarGrupo(g.id, false).then(
                    () => (archivados.recargar(), alCambiar()),
                    (e) => setError(textoAccion(e)),
                  )
                }
              >
                Sacar del archivo
              </Boton>
            </div>
          </li>
        ))}
      </ul>
      <p className="mensaje mensaje--error panel__relleno" role="alert">
        {error}
      </p>
    </Panel>
  );
}

function FormGrupo({ sinRed }: { sinRed: boolean }) {
  const [nombre, setNombre] = useState('');
  const [grado, setGrado] = useState('3°');
  const [error, setError] = useState<string>();
  const [ocupado, setOcupado] = useState(false);
  const alEnviar = async (e: FormEvent) => {
    e.preventDefault();
    if (!nombre.trim()) return setError('Escriba el nombre del grupo, por ejemplo 3B.');
    setError(undefined);
    setOcupado(true);
    try {
      const g = await crearMiGrupo(nombre, grado);
      navegar(rutaGrupo(g.id));
    } catch (falla) {
      setError(textoAccion(falla));
      setOcupado(false);
    }
  };
  return (
    <form className="formulario" onSubmit={alEnviar} noValidate>
      <Campo id="grupo-nombre" etiqueta="Nombre del grupo" autoComplete="off" nombre valor={nombre} alCambiar={setNombre} maximo={20} />
      <CampoOpciones id="grupo-grado" etiqueta="Grado" valor={grado} alCambiar={setGrado} opciones={GRADOS} />
      <Boton variante="primario" tipo="submit" icono="crear" disabled={ocupado || sinRed}>
        {sinRed ? SIN_INTERNET : ocupado ? 'Creando…' : 'Crear grupo'}
      </Boton>
      <p className="mensaje mensaje--error" role="alert">
        {error}
      </p>
    </form>
  );
}

// ---------------------------------------------------------------- Un grupo

/** Rutas bajo /docente/grupos/:g: el grupo, sus estrellas, avance, informe y lo imprimible. */
export function PaginaGrupo({
  resto,
  sinRed,
  colegioId,
  docente,
}: {
  resto: string[];
  sinRed: boolean;
  colegioId?: string | null;
  docente?: string;
}) {
  const id = decodeURIComponent(resto[0]);
  const sub = resto[1] ?? '';
  const grupos = useCarga(cargarGrupos, 'grupos');
  const archivadosCarga = useCarga(gruposArchivados, 'grupos-archivados');
  const todos = useCarga(() => cargarNinos(id), `ninos-${id}`);
  const [sacando, setSacando] = useState(false);
  const [errorSacar, setErrorSacar] = useState<string>();

  // Los niños archivados no cuentan en el grupo: solo se ven abajo, para devolverlos.
  const ninos = { ...todos, datos: todos.datos?.filter((n) => !n.archivado_en) };
  const archivadosNinos = todos.datos?.filter((n) => n.archivado_en) ?? [];
  const grupoActivo = grupos.datos?.find((g) => g.id === id);
  const grupoArch = !grupoActivo ? archivadosCarga.datos?.find((g) => g.id === id && g.archivado_en) : undefined;
  const esArchivado = Boolean(grupoArch);
  const grupo: GrupoDoc | undefined =
    grupoActivo ??
    (grupoArch
      ? {
          id: grupoArch.id,
          nombre: grupoArch.nombre,
          grado: grupoArch.grado,
          colegio_id: colegioId ?? '',
          codigo: '',
          ninos: ninos.datos?.length ?? 0,
        }
      : undefined);

  // Los personajes son los de la cartilla del grupo: se piden cuando se sabe cuál es.
  const cartilla = grupo ? cartillaDeGrupo(grupo) : '';
  const paquete = useCarga(() => (cartilla ? cargarPaquete(cartilla) : new Promise<Paquete>(() => {})), `paquete-${cartilla}`);
  useTitulo(grupo ? `Grupo ${grupo.nombre}` : 'Grupo');

  const listoBuscando = Boolean(grupos.datos && archivadosCarga.datos);
  if (listoBuscando && !grupo)
    return (
      <>
        <Encabezado titulo="Grupo" volver={{ ruta: '/docente/grupos', etiqueta: 'Mis grupos' }} />
        <Panel>
          <Vacio titulo="No se encontró este grupo" texto="Puede que ya no sea suyo o que haya cambiado el enlace, así que vuelva a Mis grupos para elegirlo.">
            <Boton variante="primario" icono="volver" ruta="/docente/grupos">
              Volver a Mis grupos
            </Boton>
          </Vacio>
        </Panel>
      </>
    );
  if (!grupo || !paquete.datos || !ninos.datos) {
    const pendiente = !grupos.datos ? grupos : !grupo ? archivadosCarga : !paquete.datos ? paquete : todos;
    return (
      <>
        <Encabezado titulo="Grupo" volver={{ ruta: '/docente/grupos', etiqueta: 'Mis grupos' }} />
        <Cargado carga={pendiente as typeof grupos}>{() => null}</Cargado>
      </>
    );
  }

  const sacarDelArchivo = () => {
    setSacando(true);
    setErrorSacar(undefined);
    void archivarGrupo(grupo.id, false).then(
      () => {
        grupos.recargar();
        archivadosCarga.recargar();
        setSacando(false);
      },
      (e) => {
        setErrorSacar(textoAccion(e));
        setSacando(false);
      },
    );
  };

  const tienePedidoTarea = !esArchivado && sub === '' && new URLSearchParams(location.search).has('tarea');

  return (
    <ConCortina>
      <AvisoEncabezado.Provider value={esArchivado && (
        <div className="nota nota--archivo no-imprimir" role="status">
          <div className="nota--archivo__fila">
            <p>Este grupo está archivado, por eso lo ve en modo de solo lectura y puede sacarlo del archivo cuando lo necesite.</p>
            <Boton disabled={sinRed || sacando} onClick={sacarDelArchivo}>
              {sinRed ? SIN_INTERNET : sacando ? 'Sacando…' : 'Sacar del archivo'}
            </Boton>
          </div>
          {errorSacar && (
            <p className="mensaje mensaje--error" role="alert">
              {errorSacar}
            </p>
          )}
        </div>
      )}>
      {sub === 'avance' ? (
        <AvanceGrupo grupo={grupo} ninos={ninos.datos} soloLectura={esArchivado} />
      ) : sub === 'informe' ? (
        <InformePeriodo grupo={grupo} ninos={ninos.datos} docente={docente} soloLectura={esArchivado} />
      ) : sub === 'asistencia' ? (
        <PanelAsistencia grupo={grupo} ninos={ninos.datos} paquete={paquete.datos} soloLectura={esArchivado} />
      ) : sub === 'notas' ? (
        <PanelNotas grupo={grupo} ninos={ninos.datos} paquete={paquete.datos} docente={docente} sinRed={sinRed} soloLectura={esArchivado} />
      ) : sub === 'lista' ? (
        <ListaEstrellas grupo={grupo} ninos={ninos.datos} soloLectura={esArchivado} />
      ) : !esArchivado && sub === 'estrellas' ? (
        <Estrellas grupo={grupo} ninos={ninos.datos} paquete={paquete.datos} />
      ) : !esArchivado && sub === 'tarjetas' ? (
        <Tarjetas grupo={grupo} ninos={ninos.datos} paquete={paquete.datos} solo={resto[2]} sinRed={sinRed} />
      ) : !esArchivado && (sub === 'tareas' || tienePedidoTarea) ? (
        <VistaTareasGrupo grupo={grupo} ninos={ninos.datos} sinRed={sinRed} />
      ) : !esArchivado && sub === 'mi-dia' ? (
        <PanelMiDia grupo={grupo} ninos={ninos.datos} sinRed={sinRed} volver={{ ruta: rutaGrupo(grupo.id), etiqueta: `Grupo ${grupo.nombre}` }} />
      ) : (
        <Grupo
          grupo={grupo}
          ninos={ninos.datos}
          archivados={archivadosNinos}
          paquete={paquete.datos}
          sinRed={sinRed}
          soloLectura={esArchivado}
          recargar={() => (todos.recargar(), grupos.recargar())}
        />
      )}
      </AvisoEncabezado.Provider>
    </ConCortina>
  );
}

function VistaTareasGrupo({ grupo, ninos, sinRed }: { grupo: GrupoDoc; ninos: Nino[]; sinRed: boolean }) {
  useTitulo(`Tareas · ${grupo.nombre}`);
  return (
    <>
      <Encabezado
        titulo="Tareas"
        meta={`Repasos y juegos para casa · Grupo ${grupo.nombre}`}
        volver={{ ruta: rutaGrupo(grupo.id), etiqueta: `Grupo ${grupo.nombre}` }}
      />
      <TareasGrupo grupo={grupo} ninos={ninos} sinRed={sinRed} />
    </>
  );
}

function Grupo({
  grupo,
  ninos,
  archivados,
  paquete,
  sinRed,
  soloLectura,
  recargar,
}: {
  grupo: GrupoDoc;
  ninos: Nino[];
  archivados: Nino[];
  paquete: Paquete;
  sinRed: boolean;
  soloLectura: boolean;
  recargar: () => void;
}) {
  const [errorArchivo, setErrorArchivo] = useState<string>();
  const [copiado, setCopiado] = useState<'codigo' | 'invitacion' | null>(null);
  const [respaldoCopiar, setRespaldoCopiar] = useState<{ etiqueta: string; texto: string } | null>(null);
  const [busquedaNino, setBusquedaNino] = useState('');
  const [soloSinAut, setSoloSinAut] = useState(false);
  const [ajustesAbiertos, setAjustesAbiertos] = useState(false);
  const mapaMulti = useMapaMultigrado();
  const campo = useRef<HTMLTextAreaElement>(null);
  const respaldoRef = useRef<HTMLTextAreaElement>(null);
  const sinAutorizar = ninos.filter((n) => !n.autorizacion).length;
  const conPinSinImprimir = ninos.filter((n) => Boolean(pinDe(n.id)) && !tarjetaImpresa(n.id));

  useEffect(() => {
    if (sinAutorizar === 0 && soloSinAut) setSoloSinAut(false);
  }, [sinAutorizar, soloSinAut]);

  useEffect(() => {
    if (!copiado) return;
    const t = window.setTimeout(() => setCopiado(null), 2600);
    return () => window.clearTimeout(t);
  }, [copiado]);

  useEffect(() => {
    if (!respaldoCopiar || !respaldoRef.current) return;
    respaldoRef.current.focus();
    respaldoRef.current.select();
  }, [respaldoCopiar]);

  const invitacionFamilias = `Hola familias de ${grupo.nombre}. En El Cuaderno de Goma pueden entrar a practicar desde casa:\n1. Abran ${URL_PUBLICA}\n2. Escriban el código del grupo: ${grupo.codigo}\n3. Elijan el apodo del niño e ingresen las tres imágenes de su tarjeta.`;

  const copiarTexto = async (texto: string, tipo: 'codigo' | 'invitacion', etiqueta: string) => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('sin-portapapeles');
      await navigator.clipboard.writeText(texto);
      setRespaldoCopiar(null);
      setCopiado(tipo);
    } catch {
      setCopiado(null);
      setRespaldoCopiar({ etiqueta, texto });
    }
  };

  const ninosVisibles = useMemo(() => {
    const q = normalizarTexto(busquedaNino);
    return ninos.filter((n) => {
      if (soloSinAut && n.autorizacion) return false;
      if (q && !normalizarTexto(n.apodo).includes(q)) return false;
      return true;
    });
  }, [ninos, busquedaNino, soloSinAut]);

  const irAAgregar = () => {
    setAjustesAbiertos(true);
    window.setTimeout(() => {
      campo.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      campo.current?.focus();
    }, 60);
  };

  return (
    <>
      <Encabezado
        titulo={`Grupo ${grupo.nombre}`}
        meta={`${resumenGradosGrupo(grupo, mapaMulti)} · ${ninos.length} ${ninos.length === 1 ? 'niño' : 'niños'}`}
        volver={{ ruta: '/docente/grupos', etiqueta: 'Mis grupos' }}
      />

      {/* Accesos directos en un solo toque: 8 tarjetas parejas con íconos duotone */}
      <RejillaTarjetas className={soloLectura ? 'grupo-atajos grupo-atajos--archivo' : 'grupo-atajos'}>
        <TarjetaNav ruta={rutaGrupo(grupo.id, '/asistencia')} icono="asistencia" titulo="Asistencia" detalle="Historial y periodo" />
        {/* En transición no hay notas: el avance va descrito en el informe. */}
        {!soloTransicion(grupo, mapaMulti) && (
          <TarjetaNav
            ruta={soloLectura ? rutaGrupo(grupo.id, '/notas') : `/docente/notas/${encodeURIComponent(grupo.id)}`}
            icono="registro"
            titulo="Notas"
            detalle={soloLectura ? 'Planilla Web Colegios' : 'Por materia y periodo'}
          />
        )}
        <TarjetaNav ruta={rutaGrupo(grupo.id, '/avance')} icono="uso" titulo="Avance" detalle="Progreso y Excel" />
        <TarjetaNav ruta={rutaGrupo(grupo.id, '/informe')} icono="documento" titulo="Informe" detalle="Periodo y familias" />
        {!soloLectura && (
          <TarjetaNav ruta={rutaGrupo(grupo.id, '/tarjetas')} icono="imprimir" titulo="Tarjetas" detalle="Imprimir QR y PIN" />
        )}
        {!soloLectura && (
          <TarjetaNav ruta={rutaGrupo(grupo.id, '/tareas')} icono="mochila" titulo="Tareas" detalle="Repasos y juegos para casa" />
        )}
        {!soloLectura && (
          <TarjetaNav ruta="/proyectar" icono="proyectar" titulo="Proyectar" detalle="Juegos en el salón" />
        )}
        {!soloLectura && (
          <TarjetaNav ruta={rutaGrupo(grupo.id, '/mi-dia')} icono="buzon" titulo="Mi día" detalle="Horario y buzón" />
        )}
        {soloLectura && (
          <TarjetaNav ruta={rutaGrupo(grupo.id, '/lista')} icono="imprimir" titulo="Imprimir lista" detalle="Lista en papel" />
        )}
      </RejillaTarjetas>

      {!soloLectura && conPinSinImprimir.length > 0 && (
        <div className="nota" role="status">
          <p>Imprima hoy las tarjetas: el PIN no se vuelve a mostrar.</p>
          <div className="acciones">
            <Boton variante="primario" icono="imprimir" ruta={rutaGrupo(grupo.id, '/tarjetas')}>
              Imprimir tarjetas
            </Boton>
          </div>
        </div>
      )}

      <div className="adultos-par">
        <div className="adultos-col">
          <Panel titulo="Niños" filas>
            {ninos.length === 0 ? (
              <div className="panel__relleno">
                <Vacio
                  titulo={`Todavía no hay niños en ${grupo.nombre}`}
                  texto={
                    soloLectura
                      ? 'Este grupo archivado no tiene niños registrados.'
                      : 'Puede agregarlos con sus nombres o apodos, sin apellidos.'
                  }
                >
                  {!soloLectura && (
                    <Boton variante="primario" icono="crear" onClick={irAAgregar}>
                      Agregar niños
                    </Boton>
                  )}
                </Vacio>
              </div>
            ) : (
              <>
                {!soloLectura && sinAutorizar > 0 && (
                  <div className="panel__relleno">
                    <div className="nota" role="status">
                      <p>
                        {sinAutorizar === 1
                          ? '1 niño no puede entrar todavía. Marque su autorización cuando la familia la firme.'
                          : `${sinAutorizar} niños no pueden entrar todavía. Marque su autorización cuando la familia la firme.`}
                      </p>
                      <div className="acciones">
                        <Boton
                          variante={soloSinAut ? 'primario' : 'secundario'}
                          onClick={() => setSoloSinAut((v) => !v)}
                        >
                          {soloSinAut ? 'Ver todos' : `Ver sin autorización (${sinAutorizar})`}
                        </Boton>
                      </div>
                    </div>
                  </div>
                )}

                {ninos.length > 8 && (
                  <div className="ninos-filtro-bar">
                    <div className="ninos-filtro-bar__campo">
                      <Icono nombre="buscar" tam={18} />
                      <input
                        type="search"
                        value={busquedaNino}
                        onChange={(e) => setBusquedaNino(e.target.value)}
                        placeholder="Buscar niño…"
                        aria-label="Buscar niño en el grupo"
                      />
                      {busquedaNino && (
                        <button
                          type="button"
                          className="ninos-filtro-bar__limpiar"
                          onClick={() => setBusquedaNino('')}
                          aria-label="Borrar búsqueda"
                        >
                          <Icono nombre="cerrar" tam={16} />
                        </button>
                      )}
                    </div>
                    <div className="ninos-filtro-bar__chips" role="group" aria-label="Filtrar lista de niños">
                      <button
                        type="button"
                        className={`ninos-chip${!soloSinAut ? ' ninos-chip--activo' : ''}`}
                        aria-pressed={!soloSinAut}
                        onClick={() => setSoloSinAut(false)}
                      >
                        Todos ({ninos.length})
                      </button>
                      <button
                        type="button"
                        className={`ninos-chip${soloSinAut ? ' ninos-chip--activo' : ''}`}
                        aria-pressed={soloSinAut}
                        onClick={() => setSoloSinAut(true)}
                      >
                        Sin autorización ({sinAutorizar})
                      </button>
                    </div>
                  </div>
                )}

                {ninosVisibles.length === 0 ? (
                  <div className="panel__relleno">
                    <Vacio
                      titulo="No hay niños con ese filtro"
                      texto="Pruebe con otro apodo o muestre la lista completa del grupo."
                    >
                      <Boton
                        variante="secundario"
                        onClick={() => {
                          setBusquedaNino('');
                          setSoloSinAut(false);
                        }}
                      >
                        Ver todos los niños
                      </Boton>
                    </Vacio>
                  </div>
                ) : (
                  <ul className="lista">
                    {ninosVisibles.map((n) =>
                      soloLectura ? (
                        <li key={n.id} className="nino">
                          <div className="nino__fila">
                            <Cara paquete={paquete} avatar={n.avatar} className="cara-d--32" />
                            <span className="nino__texto">
                              <span className="nino__apodo">{n.apodo}</span>
                              <span className={n.autorizacion ? 'meta' : 'meta meta--aviso'}>
                                {n.autorizacion ? `Autorización: ${fechaCorta(n.autorizacion)}` : 'Sin autorización marcada'}
                              </span>
                            </span>
                          </div>
                        </li>
                      ) : (
                        <FilaNino key={n.id} n={n} grupo={grupo} paquete={paquete} sinRed={sinRed} alCambiar={recargar} />
                      ),
                    )}
                  </ul>
                )}
              </>
            )}
          </Panel>
        </div>

        <div className="adultos-col">
          {!soloLectura && (
            <Panel titulo="Código del grupo">
              <div className="codigo-fila">
                <p className="codigo-grande" aria-label={`Código ${grupo.codigo.split('').join(' ')}`}>
                  {grupo.codigo}
                </p>
                <div className="codigo-copiar">
                  <Boton
                    icono="copiar"
                    onClick={() => void copiarTexto(grupo.codigo, 'codigo', 'Código del grupo')}
                  >
                    {copiado === 'codigo' ? 'Código copiado' : 'Copiar código'}
                  </Boton>
                  <Boton
                    icono="buzon"
                    onClick={() => void copiarTexto(invitacionFamilias, 'invitacion', 'Invitación para familias')}
                  >
                    {copiado === 'invitacion' ? 'Invitación copiada' : 'Copiar invitación para familias'}
                  </Boton>
                </div>
              </div>
              {respaldoCopiar && (
                <div className="codigo-respaldo" role="status">
                  <div className="codigo-respaldo__cabeza">
                    <strong>{respaldoCopiar.etiqueta}</strong>
                    <Boton variante="texto" onClick={() => setRespaldoCopiar(null)}>
                      Cerrar
                    </Boton>
                  </div>
                  <p className="meta">Mantenga presionado para copiar.</p>
                  <textarea
                    ref={respaldoRef}
                    readOnly
                    rows={respaldoCopiar.texto.includes('\n') ? 4 : 1}
                    value={respaldoCopiar.texto}
                    aria-label={respaldoCopiar.etiqueta}
                    onFocus={(e) => e.currentTarget.select()}
                  />
                </div>
              )}
              {sinAutorizar > 0 && (
                <p className="meta meta--aviso" role="status">
                  {sinAutorizar === 1
                    ? '1 niño no puede entrar todavía con este código: falta la autorización.'
                    : `${sinAutorizar} niños no pueden entrar todavía con este código: falta la autorización.`}
                </p>
              )}
              <p className="meta">Va en la tarjeta de cada niño y en su QR, aunque solo muestra a los niños con autorización y para entrar hace falta además su PIN.</p>
            </Panel>
          )}

          {(!soloLectura || ninos.length > 0) && (
            <RefuerzosGrupo grupo={grupo} ninos={ninos} paquete={paquete} soloLectura={soloLectura} />
          )}

          {!soloLectura && (
            <details
              className="grupo-ajustes"
              open={ajustesAbiertos}
              onToggle={(e) => setAjustesAbiertos(e.currentTarget.open)}
            >
              <summary className="grupo-ajustes__resumen">
                <Icono nombre="mas" tam={22} />
                <span className="grupo-ajustes__texto">
                  <span className="grupo-ajustes__titulo">Ajustes del grupo</span>
                  <span className="meta">
                    Agregar niños, aula multigrado{archivados.length > 0 ? `, ${archivados.length} ${archivados.length === 1 ? 'archivado' : 'archivados'}` : ''} o archivar el grupo
                  </span>
                </span>
                <span className="grupo-ajustes__flecha" aria-hidden="true">
                  <Icono nombre="siguiente" tam={18} />
                </span>
              </summary>
              <div className="grupo-ajustes__cuerpo">
                <Panel titulo="Agregar niños">
                  <AgregarNinos grupo={grupo} ninos={ninos} paquete={paquete} sinRed={sinRed} alListo={recargar} campo={campo} />
                </Panel>

                <ControlMultigrado grupo={grupo} />

                {archivados.length > 0 && (
                  <Panel titulo="Niños archivados" filas>
                    <ul className="lista">
                      {archivados.map((n) => (
                        <li key={n.id} className="item archivado">
                          <span className="nino__fila">
                            <Cara paquete={paquete} avatar={n.avatar} className="cara-d--32" />
                            <span className="nino__apodo">{n.apodo}</span>
                          </span>
                          <Boton disabled={sinRed} onClick={() => void archivarNino(n.id, false).then(recargar, (e) => setErrorArchivo(textoAccion(e)))}>
                            Devolver al grupo
                          </Boton>
                        </li>
                      ))}
                    </ul>
                  </Panel>
                )}

                <Panel titulo="Archivar el grupo">
                  <p className="meta">Sirve al terminar el año o cuando el grupo ya no se usa: el código deja de servir y el grupo sale de su lista, pero nada se borra, porque su avance sigue en los informes y tableros y lo puede sacar del archivo cuando quiera.</p>
                  <Confirmar
                    etiqueta="Archivar el grupo"
                    pregunta={`¿Archivar ${grupo.nombre}? Los niños ya no podrán entrar con este código.`}
                    si="Sí, archivar"
                    disabled={sinRed}
                    alConfirmar={() => void archivarGrupo(grupo.id).then(() => navegar('/docente/grupos'), (e) => setErrorArchivo(textoAccion(e)))}
                  />
                  <p className="mensaje mensaje--error" role="alert">
                    {errorArchivo}
                  </p>
                </Panel>
              </div>
            </details>
          )}
        </div>
      </div>
    </>
  );
}

function FilaNino({ n, grupo, paquete, sinRed, alCambiar }: { n: Nino; grupo: GrupoDoc; paquete: Paquete; sinRed: boolean; alCambiar: () => void }) {
  const [abierta, setAbierta] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const [aviso, setAviso] = useState<{ ok: boolean; texto: string; imprimir?: boolean }>();

  const hacer = async (que: () => Promise<unknown>, ok?: { texto: string; imprimir?: boolean }) => {
    setOcupado(true);
    setAviso(undefined);
    try {
      await que();
      if (ok) setAviso({ ok: true, ...ok });
      alCambiar();
    } catch (falla) {
      setAviso({ ok: false, texto: textoAccion(falla) });
    } finally {
      setOcupado(false);
    }
  };
  const bloqueado = sinRed || ocupado;
  const id = `n-${n.id}`;

  return (
    <li className="nino">
      <div className="nino__fila">
        <Cara paquete={paquete} avatar={n.avatar} className="cara-d--32" />
        <span className="nino__texto">
          <span className="nino__apodo">{n.apodo}</span>
          <span className={n.autorizacion ? 'meta' : 'meta meta--aviso'}>{n.autorizacion ? `Autorización: ${fechaCorta(n.autorizacion)}` : 'No puede entrar: falta la autorización'}</span>
        </span>
        <label className="casilla" title={sinRed ? SIN_INTERNET : 'Autorización recibida'}>
          <input type="checkbox" checked={Boolean(n.autorizacion)} disabled={bloqueado} aria-label={`Autorización recibida de ${n.apodo}`} onChange={(e) => void hacer(() => ponerAutorizacion(n.id, e.target.checked ? hoyCo() : null))} />
          <span className="casilla__caja" aria-hidden="true">
            <Icono nombre="marca" />
          </span>
        </label>
        <button type="button" className="boton boton--texto nino__mas" aria-expanded={abierta} aria-controls={id} aria-label={`Opciones de ${n.apodo}`} onClick={() => setAbierta(!abierta)}>
          <Icono nombre="mas" />
        </button>
      </div>
      {abierta && (
        <div className="nino__opciones" id={id}>
          {n.autorizacion && (
            <div className="campo">
              <label htmlFor={`${id}-fecha`}>Fecha de la autorización</label>
              <input id={`${id}-fecha`} type="date" value={n.autorizacion} max={hoyCo()} disabled={bloqueado} onChange={(e) => e.target.value && void hacer(() => ponerAutorizacion(n.id, e.target.value))} />
            </div>
          )}
          <fieldset className="personajes">
            <legend>Personaje</legend>
            {paquete.heroes.map((h) => (
              <label key={h.id} className="personaje">
                <input type="radio" name={`${id}-personaje`} checked={n.avatar === h.id} disabled={bloqueado} onChange={() => void hacer(() => ponerPersonaje(n.id, h.id))} />
                <Cara paquete={paquete} avatar={h.id} className="cara-d--40" />
                <span>{h.nombre}</span>
              </label>
            ))}
          </fieldset>
          <BitacoraNino estudianteId={n.id} apodo={n.apodo} />
          <RefuerzoNino
            estudianteId={n.id}
            grupoId={grupo.id}
            apodo={n.apodo}
            materiaInicial={materiaPorCartilla(cartillaDeGrupo(grupo))}
          />
          <PiarNino estudianteId={n.id} apodo={n.apodo} />
          <div className="item__acciones">
            <Boton
              disabled={bloqueado}
              onClick={() =>
                void hacer(
                  async () => {
                    await cambiarPin(n.id);
                    desmarcarTarjetaImpresa(n.id);
                  },
                  { texto: 'PIN nuevo guardado, que solo se ve en la tarjeta impresa.', imprimir: true },
                )
              }
            >
              Cambiar PIN
            </Boton>
            <Confirmar etiqueta="Archivar" pregunta={`¿Archivar a ${n.apodo}? Sale del grupo y ya no entra con su tarjeta; su avance y sus calcomanías quedan guardados.`} si="Sí, archivar" disabled={bloqueado} alConfirmar={() => void hacer(() => archivarNino(n.id))} />
          </div>
          {sinRed && <p className="meta">{SIN_INTERNET} para cambiar algo de un niño.</p>}
          {aviso && (
            <p className={`mensaje ${aviso.ok ? 'mensaje--ok' : 'mensaje--error'}`} role={aviso.ok ? 'status' : 'alert'}>
              {aviso.texto}{' '}
              {aviso.imprimir && (
                <Enlace ruta={rutaGrupo(grupo.id, `/tarjetas/${encodeURIComponent(n.id)}`)} className="enlace">
                  Imprimir la tarjeta
                </Enlace>
              )}
            </p>
          )}
        </div>
      )}
    </li>
  );
}

function analizarListaApodos(texto: string, existentesLista: Nino[]) {
  const crudos = apodosDe(texto.replace(/[,;]+/g, '\n'));
  const vistos = new Set<string>();
  const unicos: string[] = [];
  let repetidosLista = 0;
  for (const a of crudos) {
    const clave = a.toLocaleLowerCase('es');
    if (vistos.has(clave)) {
      repetidosLista++;
    } else {
      vistos.add(clave);
      unicos.push(a);
    }
  }
  const existentes = new Set(existentesLista.map((n) => n.apodo.toLocaleLowerCase('es')));
  const yaEstan = unicos.filter((a) => existentes.has(a.toLocaleLowerCase('es')));
  const nuevos = unicos.filter((a) => !existentes.has(a.toLocaleLowerCase('es')));
  const largos = nuevos.filter((a) => a.length > 30);
  return { unicos, nuevos, yaEstan, repetidosLista, largos };
}

function AgregarNinos({ grupo, ninos, paquete, sinRed, alListo, campo }: { grupo: GrupoDoc; ninos: Nino[]; paquete: Paquete; sinRed: boolean; alListo: () => void; campo: React.RefObject<HTMLTextAreaElement | null> }) {
  const [texto, setTexto] = useState('');
  const [avatar, setAvatar] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const [resultado, setResultado] = useState<{ ok: boolean; lineas: string[]; imprimir?: boolean }>();

  const vistaPrevia = useMemo(() => analizarListaApodos(texto, ninos), [texto, ninos]);

  const alEnviar = async (e: FormEvent) => {
    e.preventDefault();
    const { unicos, nuevos, yaEstan, largos } = analizarListaApodos(texto, ninos);
    if (unicos.length === 0) return setResultado({ ok: false, lineas: ['Escriba al menos un apodo.'] });
    if (nuevos.length > 60) return setResultado({ ok: false, lineas: ['Agregue hasta 60 niños a la vez.'] });
    if (largos.length > 0) return setResultado({ ok: false, lineas: [`"${largos[0]}" tiene más de 30 letras, así que use solo el apodo o el primer nombre.`] });
    setOcupado(true);
    setResultado(undefined);
    try {
      const r = await agregarNinos(grupo.id, nuevos, avatar, paquete.heroes, ninos.length);
      const fallas = [...yaEstan.map((apodo) => ({ apodo, motivo: 'ya está en el grupo' })), ...r.fallas];
      setTexto(fallas.map((f) => f.apodo).join('\n'));
      setResultado({
        ok: fallas.length === 0,
        imprimir: r.creados.length > 0,
        lineas: [r.creados.length > 0 ? `Se ${r.creados.length === 1 ? 'agregó 1 niño' : `agregaron ${r.creados.length} niños`}.` : '', ...fallas.map((f) => `${f.apodo}: ${f.motivo}; si se repite un apodo, agregue una inicial (Juan M).`)].filter(Boolean),
      });
      if (r.creados.length) alListo();
    } catch (falla) {
      setResultado({ ok: false, lineas: [textoAccion(falla)] });
      alListo();
    } finally {
      setOcupado(false);
    }
  };

  return (
    <form className="formulario" onSubmit={alEnviar} noValidate>
      <div className="campo">
        <label htmlFor="nuevos-apodos">Apodos</label>
        <textarea id="nuevos-apodos" ref={campo} rows={4} value={texto} onChange={(e) => setTexto(e.target.value)} autoCapitalize="words" spellCheck={false} autoComplete="off" aria-describedby="nuevos-ayuda" />
        <p id="nuevos-ayuda" className="meta">
          Uno por línea o separados por comas: use solo el apodo o el primer nombre, sin apellidos, y si se repite, agregue una inicial (Juan M).
        </p>
      </div>
      {vistaPrevia.unicos.length > 0 && (
        <div className="apodos-preview" aria-live="polite">
          <p className="apodos-preview__titulo">
            Vista previa: {vistaPrevia.nuevos.length} {vistaPrevia.nuevos.length === 1 ? 'niño listo' : 'niños listos'} para agregar
          </p>
          {vistaPrevia.nuevos.length > 0 && (
            <ul className="apodos-preview__lista">
              {vistaPrevia.nuevos.slice(0, 24).map((a) => (
                <li key={a} className={a.length > 30 ? 'apodos-preview__chip apodos-preview__chip--aviso' : 'apodos-preview__chip'}>
                  {a}
                </li>
              ))}
              {vistaPrevia.nuevos.length > 24 && (
                <li className="apodos-preview__chip apodos-preview__chip--mas">
                  +{vistaPrevia.nuevos.length - 24} más
                </li>
              )}
            </ul>
          )}
          {vistaPrevia.repetidosLista > 0 && (
            <p className="meta">
              Se {vistaPrevia.repetidosLista === 1 ? 'omitió 1 nombre repetido' : `omitieron ${vistaPrevia.repetidosLista} nombres repetidos`} en la lista pegada.
            </p>
          )}
          {vistaPrevia.yaEstan.length > 0 && (
            <p className="meta meta--aviso">
              Ya {vistaPrevia.yaEstan.length === 1 ? 'está' : 'están'} en el grupo: {vistaPrevia.yaEstan.join(', ')}.
            </p>
          )}
          {vistaPrevia.largos.length > 0 && (
            <p className="meta meta--aviso">
              Acorte a 30 letras o menos: {vistaPrevia.largos.join(', ')}.
            </p>
          )}
        </div>
      )}
      <CampoOpciones id="nuevos-personaje" etiqueta="Personaje" valor={avatar} alCambiar={setAvatar} vacio="Alternar entre los tres" opciones={paquete.heroes.map((h) => ({ valor: h.id, etiqueta: h.nombre }))} />
      <Boton variante="primario" tipo="submit" icono="crear" disabled={ocupado || sinRed}>
        {sinRed ? SIN_INTERNET : ocupado ? 'Agregando…' : 'Agregar'}
      </Boton>
      {resultado && (
        <div className={`mensaje ${resultado.ok ? 'mensaje--ok' : 'mensaje--error'}`} role={resultado.ok ? 'status' : 'alert'}>
          {resultado.lineas.map((l) => (
            <p key={l}>{l}</p>
          ))}
          {resultado.imprimir && (
            <p className="meta">
              Marque la autorización de cada niño para que pueda entrar, y tenga en cuenta que el PIN solo se ve al imprimir:{' '}
              <Enlace ruta={rutaGrupo(grupo.id, '/tarjetas')} className="enlace">
                imprimir tarjetas
              </Enlace>
              .
            </p>
          )}
        </div>
      )}
    </form>
  );
}

// ---------------------------------------------------------------- Dar calcomanías

const NOMBRE_MOTIVO: Record<Motivo, string> = {
  participar: 'participar',
  colaborar: 'colaborar',
  buen_companero: 'buen compañero',
  superacion: 'superación',
};

function Estrellas({ grupo, ninos, paquete }: { grupo: GrupoDoc; ninos: Nino[]; paquete: Paquete }) {
  useTitulo(`Calcomanías · ${grupo.nombre}`);
  const cola = useCola();
  const ids = ninos.map((n) => n.id);
  const hoy = useCarga(() => reconocidosHoy(ids), `hoy-${grupo.id}-${ids.length}`);
  const [hoja, setHoja] = useState<Nino | null>(null);
  const [equipo, setEquipo] = useState(false);
  const [marcados, setMarcados] = useState<Set<string>>(new Set());
  const hayPorDeshacer = cola.acciones.some((a) => a.listoEn > Date.now());
  const ahora = useAhora(hayPorDeshacer);

  const nombres = new Map(ninos.map((n) => [n.id, n.apodo]));
  const deHoy = new Set(cola.acciones.filter((a) => a.creado > Date.now() - 24 * 3600e3).flatMap((a) => a.ninos));
  const reconocido = (id: string) => deHoy.has(id) || cola.subidas.includes(id) || Boolean(hoy.datos?.has(id));
  const avisos = cola.acciones.filter((a) => a.listoEn > ahora && a.ninos.some((id) => nombres.has(id))).slice(-3).reverse();

  const dar = (idsNinos: string[], motivo: Motivo) => {
    darEstrellas(idsNinos, motivo, paquete.cartilla);
    setHoja(null);
    setEquipo(false);
    setMarcados(new Set());
  };

  const quien = (a: { ninos: string[] }) => {
    const primero = nombres.get(a.ninos[0]) ?? 'Un niño';
    return a.ninos.length === 1 ? primero : `${primero} y ${a.ninos.length - 1} más`;
  };

  return (
    <>
      <Encabezado titulo={`Calcomanías · ${grupo.nombre}`} meta="Toque a un niño y elija Participar, Colaborar, Buen compañero o Superación, pues cada una es una calcomanía y una vez pegada no se quita." volver={{ ruta: rutaGrupo(grupo.id), etiqueta: `Grupo ${grupo.nombre}` }} />
      {cola.rechazo && <Rechazo texto={cola.rechazo} />}
      {ninos.length === 0 ? (
        <Panel>
          <Vacio
            titulo="Todavía no hay niños en este grupo"
            texto="Puede agregarlos con sus nombres o apodos para entregarles calcomanías en clase."
          >
            <Boton variante="primario" icono="crear" ruta={rutaGrupo(grupo.id)}>
              Agregar niños
            </Boton>
          </Vacio>
        </Panel>
      ) : (
        <>
          <div className="acciones">
            <Boton icono="grupos" onClick={() => (setEquipo(!equipo), setMarcados(new Set()))}>
              {equipo ? 'Cancelar el equipo' : 'Colaborar en equipo'}
            </Boton>
          </div>
          <Panel filas>
            <ul className="lista">
              {ninos.map((n) => {
                const reciente = cola.acciones.find((a) => a.ninos.includes(n.id) && ahora - a.creado < 1200 && a.listoEn > ahora);
                const contenido = (
                  <>
                    <Cara paquete={paquete} avatar={n.avatar} className="cara-d--32" />
                    <span className="nino__apodo">{n.apodo}</span>
                    {reconocido(n.id) && (
                      <span className="punto" role="img" aria-label="Ya reconocido hoy" title="Ya reconocido hoy" />
                    )}
                    {reciente && (
                      <span className="mas-estrellas">
                        +<Calcomania tipo={reciente.motivo} alto={22} />
                      </span>
                    )}
                  </>
                );
                return (
                  <li key={n.id}>
                    {equipo ? (
                      <label className="estrella-fila estrella-fila--marca">
                        <input type="checkbox" checked={marcados.has(n.id)} onChange={() => setMarcados((m) => { const s = new Set(m); if (!s.delete(n.id)) s.add(n.id); return s; })} />
                        <span className="casilla__caja" aria-hidden="true">
                          <Icono nombre="marca" />
                        </span>
                        {contenido}
                      </label>
                    ) : (
                      <button type="button" className="estrella-fila" onClick={() => setHoja(n)}>
                        {contenido}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </Panel>
          <p className="meta">
            <span className="punto punto--texto" aria-hidden="true" /> Ya reconocido hoy. Solo usted lo ve.
          </p>
        </>
      )}

      {equipo && (
        <div className="barra-equipo">
          <Boton variante="primario" ancho disabled={marcados.size === 0} onClick={() => dar([...marcados], 'colaborar')}>
            {marcados.size === 0 ? 'Marque a los niños' : `Dar colaborar a ${marcados.size}`}
          </Boton>
        </div>
      )}

      {avisos.length > 0 && (
        <div className={`avisos${equipo ? ' avisos--alto' : ''}`} role="status" aria-live="polite">
          {avisos.map((a) => (
            <p key={a.accion} className="aviso-estrella">
              <span>
                {quien(a)}: {NOMBRE_MOTIVO[a.motivo]}
              </span>
              <button type="button" className="boton boton--texto" onClick={() => deshacer(a.accion)}>
                Deshacer
              </button>
            </p>
          ))}
        </div>
      )}

      {hoja && <HojaEstrellas nino={hoja} paquete={paquete} alElegir={(m) => dar([hoja.id], m)} alCerrar={() => setHoja(null)} />}
    </>
  );
}

function HojaEstrellas({ nino, paquete, alElegir, alCerrar }: { nino: Nino; paquete: Paquete; alElegir: (m: Motivo) => void; alCerrar: () => void }) {
  const primero = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    primero.current?.focus();
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && alCerrar();
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [alCerrar]);
  return (
    <div className="hoja-fondo" onClick={(e) => e.target === e.currentTarget && alCerrar()}>
      <div className="hoja" role="dialog" aria-modal="true" aria-labelledby="hoja-titulo">
        <div className="hoja__cabeza">
          <Cara paquete={paquete} avatar={nino.avatar} className="cara-d--40" />
          <h2 id="hoja-titulo" className="h3">
            {nino.apodo}
          </h2>
        </div>
        <button type="button" ref={primero} className="boton boton--primario hoja__boton" onClick={() => alElegir('participar')}>
          <Calcomania tipo="participar" alto={34} />
          <span>Participar</span>
        </button>
        <button type="button" className="boton boton--primario hoja__boton" onClick={() => alElegir('colaborar')}>
          <Calcomania tipo="colaborar" alto={28} />
          <span>Colaborar</span>
        </button>
        <button type="button" className="boton boton--secundario hoja__boton" onClick={() => alElegir('buen_companero')}>
          <Icono nombre="companero" />
          <span>Buen compañero</span>
        </button>
        <button type="button" className="boton boton--secundario hoja__boton" onClick={() => alElegir('superacion')}>
          <Icono nombre="estrella" />
          <span>Superación</span>
        </button>
        <Boton variante="texto" ancho onClick={alCerrar}>
          Cerrar
        </Boton>
      </div>
    </div>
  );
}
