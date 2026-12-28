// Asistencia del grupo (/docente/grupos/:g/asistencia): marcar presente, ausente o con excusa
// por día, consultar el historial por fecha y revisar el resumen de ausencias y excusas del
// periodo. Si no hay señal, guarda en este aparato y sube sola cuando vuelva internet.
import { useEffect, useMemo, useState } from 'react';
import './registro.css';
import { Boton, Encabezado, Panel, Vacio } from './base';
import { Cargado, textoAccion, useCarga, useTitulo } from './comun';
import { hoyCo, type GrupoDoc, type Nino, type Paquete } from './docente';
import { Cara, fechaCorta } from './docenteComun';
import { Icono } from './Icono';
import { AvisoColaRegistro } from './AvisoColaRegistro';
import {
  cargarAsistencia,
  cargarAvisosAusencia,
  guardarAsistenciaDia,
  leerPeriodos,
  periodoActual,
  useColaRegistro,
  type EstadoAsistencia,
  type MarcaAsistencia,
} from './registro';

function restarDiasIso(iso: string, dias: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - dias);
  return d.toISOString().slice(0, 10);
}

const ETIQUETA_ESTADO: Record<EstadoAsistencia, string> = {
  presente: 'Presente',
  ausente: 'Ausente',
  excusa: 'Excusa',
};

export function PanelAsistencia({
  grupo,
  ninos,
  paquete,
  soloLectura = false,
}: {
  grupo: GrupoDoc;
  ninos: Nino[];
  paquete: Paquete;
  soloLectura?: boolean;
}) {
  useTitulo(`Asistencia · ${grupo.nombre}`);
  const hoy = hoyCo();
  const ayer = restarDiasIso(hoy, 1);
  const periodos = useMemo(() => leerPeriodos(Number(hoy.slice(0, 4))), [hoy]);
  const [periodoSel, setPeriodoSel] = useState(() => String(periodoActual(periodos, hoy)));
  const [vista, setVista] = useState<'dia' | 'historial' | 'periodo'>('dia');
  const [fecha, setFecha] = useState(hoy);
  const [diaAbierto, setDiaAbierto] = useState<string | null>(null);
  const [borrador, setBorrador] = useState<Record<string, EstadoAsistencia>>({});
  const [guardando, setGuardando] = useState(false);
  const [aviso, setAviso] = useState<{ ok: boolean; texto: string } | null>(null);

  const colaReg = useColaRegistro();

  // Cargamos desde el inicio del año escolar (1.º de enero) para cubrir todos los periodos e historial.
  const desdeAnio = `${hoy.slice(0, 4)}-01-01`;
  const carga = useCarga(() => cargarAsistencia(grupo.id, desdeAnio), `asistencia-${grupo.id}-${desdeAnio}`);

  // Sincroniza el borrador cada vez que cambia la fecha seleccionada o llegan filas nuevas.
  useEffect(() => {
    if (!carga.datos) return;
    const mapa: Record<string, EstadoAsistencia> = {};
    for (const f of carga.datos.filas) {
      if (f.fecha === fecha) mapa[f.estudiante_id] = f.estado;
    }
    setBorrador(mapa);
  }, [fecha, carga.datos]);

  const volver = soloLectura
    ? { ruta: '/docente/grupos', etiqueta: 'Mis grupos' }
    : { ruta: `/docente/grupos/${encodeURIComponent(grupo.id)}`, etiqueta: `Grupo ${grupo.nombre}` };

  const [avisos, setAvisos] = useState<Record<string, string>>({});
  useEffect(() => {
    let vivo = true;
    setAvisos({});
    void cargarAvisosAusencia(grupo.id, fecha).then((a) => vivo && setAvisos(a));
    return () => {
      vivo = false;
    };
  }, [grupo.id, fecha]);

  const estadoDe = (id: string): EstadoAsistencia => borrador[id] ?? 'presente';

  const guardarMarcas = async (nuevoMapa: Record<string, EstadoAsistencia>, fechaObjetivo: string) => {
    const marcas: MarcaAsistencia[] = ninos.map((n) => ({
      estudiante: n.id,
      estado: nuevoMapa[n.id] ?? 'presente',
    }));
    setGuardando(true);
    setAviso(null);
    try {
      const res = await guardarAsistenciaDia(grupo.id, fechaObjetivo, marcas);
      if (res.falta024) {
        setAviso({
          ok: true,
          texto: 'Guardada en este aparato (la nube se activa con la próxima actualización).',
        });
      } else if (res.enNube) {
        setAviso({ ok: true, texto: `Asistencia del ${fechaCorta(fechaObjetivo)} guardada.` });
      } else {
        setAviso(null);
      }
      carga.recargar();
    } catch (e) {
      setAviso({ ok: false, texto: textoAccion(e) });
    } finally {
      setGuardando(false);
    }
  };

  const cambiarEstado = (ninoId: string, nuevo: EstadoAsistencia) => {
    if (soloLectura) return;
    const siguiente = { ...borrador, [ninoId]: nuevo };
    setBorrador(siguiente);
    void guardarMarcas(siguiente, fecha);
  };

  const marcarTodosPresentes = () => {
    if (soloLectura) return;
    const todos: Record<string, EstadoAsistencia> = {};
    for (const n of ninos) todos[n.id] = 'presente';
    setBorrador(todos);
    void guardarMarcas(todos, fecha);
  };

  // Conteos del día seleccionado
  const conteosDia = useMemo(() => {
    let presentes = 0;
    let ausentes = 0;
    let excusas = 0;
    for (const n of ninos) {
      const e = borrador[n.id] ?? 'presente';
      if (e === 'ausente') ausentes++;
      else if (e === 'excusa') excusas++;
      else presentes++;
    }
    return { presentes, ausentes, excusas };
  }, [ninos, borrador]);

  // Historial agrupado por fecha (descendente)
  const historialDias = useMemo(() => {
    const filas = carga.datos?.filas ?? [];
    const porFecha = new Map<string, { presentes: number; ausentes: Nino[]; excusas: Nino[] }>();
    const mapaNinos = new Map(ninos.map((n) => [n.id, n]));
    for (const f of filas) {
      const entry = porFecha.get(f.fecha) ?? { presentes: 0, ausentes: [], excusas: [] };
      const nino = mapaNinos.get(f.estudiante_id);
      if (f.estado === 'ausente' && nino) entry.ausentes.push(nino);
      else if (f.estado === 'excusa' && nino) entry.excusas.push(nino);
      else if (f.estado === 'presente') entry.presentes++;
      porFecha.set(f.fecha, entry);
    }
    return [...porFecha.entries()]
      .sort(([a], [b]) => b.localeCompare(a))
      .map(([f, datos]) => ({ fecha: f, ...datos }));
  }, [carga.datos, ninos]);

  // Resumen del periodo seleccionado
  const rangoPeriodo = periodos[periodoSel] ?? periodos['1'];
  const resumenPeriodo = useMemo(() => {
    const filas = (carga.datos?.filas ?? []).filter(
      (f) => f.fecha >= rangoPeriodo.desde && f.fecha <= rangoPeriodo.hasta,
    );
    const fechasUnicas = new Set(filas.map((f) => f.fecha));
    const porNino = ninos.map((n) => {
      let ausencias = 0;
      let excusas = 0;
      let presentes = 0;
      for (const f of filas) {
        if (f.estudiante_id !== n.id) continue;
        if (f.estado === 'ausente') ausencias++;
        else if (f.estado === 'excusa') excusas++;
        else presentes++;
      }
      return { nino: n, ausencias, excusas, presentes };
    });
    return { diasRegistrados: fechasUnicas.size, porNino };
  }, [carga.datos, ninos, rangoPeriodo]);

  const falta024 = carga.datos?.activoEnNube === false || colaReg.falta024;

  return (
    <>
      <div className="no-imprimir">
        <Encabezado
          titulo={`Asistencia · ${grupo.nombre}`}
          meta="Todos empiezan presentes, así que marque solo las ausencias o excusas del día."
          volver={volver}
        />
      </div>

      {falta024 && (
        <p className="nota no-imprimir" role="status">
          La asistencia en la nube se activa con la próxima actualización; mientras tanto se guarda en este aparato.
        </p>
      )}

      <AvisoColaRegistro
        tipo="asistencia"
        cantidad={colaReg.asistenciaPorSubir}
        ocultar={falta024}
        alSubir={carga.recargar}
      />

      <div className="reg-tabs no-imprimir" role="tablist" aria-label="Vistas de asistencia">
        <button
          type="button"
          role="tab"
          className="reg-tab"
          aria-selected={vista === 'dia'}
          onClick={() => setVista('dia')}
        >
          Por día
        </button>
        <button
          type="button"
          role="tab"
          className="reg-tab"
          aria-selected={vista === 'historial'}
          onClick={() => setVista('historial')}
        >
          Historial ({historialDias.length})
        </button>
        <button
          type="button"
          role="tab"
          className="reg-tab"
          aria-selected={vista === 'periodo'}
          onClick={() => setVista('periodo')}
        >
          Resumen periodo
        </button>
      </div>

      <Cargado carga={carga}>
        {() =>
          ninos.length === 0 ? (
            <Panel>
              <Vacio
                titulo={`Todavía no hay niños en ${grupo.nombre}`}
                texto="Agregue los niños del grupo para llevar su asistencia diaria y el resumen del periodo."
              >
                {!soloLectura && (
                  <Boton variante="primario" icono="crear" ruta={`/docente/grupos/${encodeURIComponent(grupo.id)}`}>
                    Agregar niños
                  </Boton>
                )}
              </Vacio>
            </Panel>
          ) : (
            <>
              {vista === 'dia' && (
                <>
                  <Panel titulo="Fecha de asistencia">
                    <div className="reg-barra-controles">
                      <div className="campo">
                        <label htmlFor="asist-fecha">Día</label>
                        <input
                          id="asist-fecha"
                          type="date"
                          value={fecha}
                          max={hoy}
                          onChange={(e) => {
                            if (e.target.value && e.target.value <= hoy) setFecha(e.target.value);
                          }}
                        />
                      </div>
                      <div className="reg-chips">
                        <button
                          type="button"
                          className="reg-chip"
                          aria-pressed={fecha === hoy}
                          onClick={() => setFecha(hoy)}
                        >
                          Hoy
                        </button>
                        <button
                          type="button"
                          className="reg-chip"
                          aria-pressed={fecha === ayer}
                          onClick={() => setFecha(ayer)}
                        >
                          Ayer
                        </button>
                        {!soloLectura && (
                          <button
                            type="button"
                            className="reg-chip"
                            disabled={guardando}
                            onClick={marcarTodosPresentes}
                          >
                            <Icono nombre="marca" tam={18} />
                            Todos presentes
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="asist-resumen-bar" aria-label="Totales del día">
                      <div className="asist-kpi">
                        <strong>{conteosDia.presentes}</strong>
                        <span>Presentes</span>
                      </div>
                      <div className="asist-kpi">
                        <strong>{conteosDia.ausentes}</strong>
                        <span>Ausentes</span>
                      </div>
                      <div className="asist-kpi">
                        <strong>{conteosDia.excusas}</strong>
                        <span>Con excusa</span>
                      </div>
                    </div>

                    {aviso && (
                      <p
                        className={`mensaje ${aviso.ok ? 'mensaje--ok' : 'mensaje--error'}`}
                        role={aviso.ok ? 'status' : 'alert'}
                      >
                        {aviso.texto}
                      </p>
                    )}
                  </Panel>

                  <Panel
                    titulo={`Lista del ${fecha === hoy ? 'día de hoy' : fechaCorta(fecha)}`}
                    fin={<span className="meta">{guardando ? 'Guardando…' : 'Se guarda al tocar'}</span>}
                    filas
                  >
                    <ul className="lista">
                      {ninos.map((n) => {
                        const actual = estadoDe(n.id);
                        return (
                          <li key={n.id} className="asist-fila">
                            <span className="asist-fila__quien">
                              <Cara paquete={paquete} avatar={n.avatar} className="cara-d--32" />
                              <span className="nino__apodo">
                                {n.apodo}
                                {avisos[n.id] && <span className="hoy-lista-asist__aviso">Avisó la familia: {avisos[n.id]}</span>}
                              </span>
                            </span>
                            <div className="asist-opciones" role="group" aria-label={`Asistencia de ${n.apodo}`}>
                              {(['presente', 'ausente', 'excusa'] as const).map((est) => (
                                <button
                                  key={est}
                                  type="button"
                                  disabled={soloLectura}
                                  className={`asist-btn asist-btn--${est}`}
                                  aria-pressed={actual === est}
                                  onClick={() => cambiarEstado(n.id, est)}
                                >
                                  {ETIQUETA_ESTADO[est]}
                                </button>
                              ))}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </Panel>

                  <AvisoColaRegistro
                    tipo="asistencia"
                    cantidad={colaReg.asistenciaPorSubir}
                    ocultar={falta024}
                    alSubir={carga.recargar}
                  />
                </>
              )}

              {vista === 'historial' && (
                <Panel titulo="Historial por día" filas>
                  {historialDias.length === 0 ? (
                    <div className="panel__relleno">
                      <Vacio
                        titulo="Todavía no hay días registrados"
                        texto="Cuando marque la asistencia desde Hoy o desde la pestaña Por día, cada jornada aparecerá aquí."
                      >
                        <Boton variante="primario" onClick={() => setVista('dia')}>
                          Tomar asistencia de hoy
                        </Boton>
                      </Vacio>
                    </div>
                  ) : (
                    <ul className="lista">
                      {historialDias.map((d) => {
                        const abierto = diaAbierto === d.fecha;
                        return (
                          <li key={d.fecha} className="asist-dia">
                            <button
                              type="button"
                              className="asist-dia__cabeza"
                              aria-expanded={abierto}
                              onClick={() => setDiaAbierto(abierto ? null : d.fecha)}
                            >
                              <strong>{d.fecha === hoy ? `Hoy · ${fechaCorta(d.fecha)}` : fechaCorta(d.fecha)}</strong>
                              <span className="reg-chips">
                                <span className="reg-insignia reg-insignia--ok">{d.presentes} presentes</span>
                                {d.ausentes.length > 0 && (
                                  <span className="reg-insignia reg-insignia--peligro">
                                    {d.ausentes.length} {d.ausentes.length === 1 ? 'ausente' : 'ausentes'}
                                  </span>
                                )}
                                {d.excusas.length > 0 && (
                                  <span className="reg-insignia reg-insignia--aviso">
                                    {d.excusas.length} {d.excusas.length === 1 ? 'excusa' : 'excusas'}
                                  </span>
                                )}
                              </span>
                            </button>
                            {abierto && (
                              <div className="asist-dia__detalle">
                                {d.ausentes.length > 0 && (
                                  <p className="sec">
                                    <strong>Ausentes:</strong> {d.ausentes.map((n) => n.apodo).join(', ')}
                                  </p>
                                )}
                                {d.excusas.length > 0 && (
                                  <p className="sec">
                                    <strong>Con excusa:</strong> {d.excusas.map((n) => n.apodo).join(', ')}
                                  </p>
                                )}
                                {d.ausentes.length === 0 && d.excusas.length === 0 && (
                                  <p className="meta">Asistencia completa en esta jornada.</p>
                                )}
                                {!soloLectura && (
                                  <div>
                                    <Boton
                                      variante="secundario"
                                      onClick={() => {
                                        setFecha(d.fecha);
                                        setVista('dia');
                                      }}
                                    >
                                      Editar este día
                                    </Boton>
                                  </div>
                                )}
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </Panel>
              )}

              {vista === 'periodo' && (
                <>
                  <div className="no-imprimir">
                    <Panel titulo="Periodo">
                      <div className="reg-chips" role="group" aria-label="Elegir periodo">
                        {['1', '2', '3', '4'].map((num) => (
                          <button
                            key={num}
                            type="button"
                            className="reg-chip"
                            aria-pressed={periodoSel === num}
                            onClick={() => setPeriodoSel(num)}
                          >
                            Periodo {num}
                          </button>
                        ))}
                      </div>
                      <p className="meta">
                        Del {fechaCorta(rangoPeriodo.desde)} al {fechaCorta(rangoPeriodo.hasta)} ·{' '}
                        {resumenPeriodo.diasRegistrados}{' '}
                        {resumenPeriodo.diasRegistrados === 1 ? 'día registrado' : 'días registrados'}.
                      </p>
                      <div className="acciones">
                        <Boton icono="imprimir" onClick={() => window.print()}>
                          Imprimir resumen
                        </Boton>
                      </div>
                    </Panel>
                  </div>

                  <Panel
                    titulo={`Resumen del periodo ${periodoSel} · ${grupo.nombre}`}
                    fin={<span className="meta">{resumenPeriodo.diasRegistrados} días</span>}
                    filas
                  >
                    <div className="asist-tabla-wrap">
                      <table className="asist-tabla">
                        <thead>
                          <tr>
                            <th scope="col">Estudiante</th>
                            <th scope="col" className="num">Ausencias</th>
                            <th scope="col" className="num">Excusas</th>
                            <th scope="col" className="num">Presentes</th>
                          </tr>
                        </thead>
                        <tbody>
                          {resumenPeriodo.porNino.map(({ nino, ausencias, excusas, presentes }) => (
                            <tr key={nino.id}>
                              <td>{nino.apodo}</td>
                              <td className="num">{ausencias}</td>
                              <td className="num">{excusas}</td>
                              <td className="num">{presentes}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </Panel>
                </>
              )}
            </>
          )
        }
      </Cargado>
    </>
  );
}
