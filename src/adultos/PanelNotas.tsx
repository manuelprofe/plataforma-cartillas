// Notas del periodo para Web Colegios (/docente/grupos/:g/notas, migración 024).
// Permite registrar nota (1.0 a 5.0) y observación corta por materia y periodo, con ayudas
// para ahorrar tiempo (misma nota para varios, sugerencia por misiones y calcomanías, avance
// "X de Y listas"), copiar la columna en el orden de la lista para pegar en Web Colegios,
// imprimir la planilla y publicar o retirar las notas para las familias.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import './registro.css';
import { Boton, Encabezado, Enlace, Panel, Vacio } from './base';
import { Cargado, textoAccion, useCarga, useTitulo } from './comun';
import { useCuenta } from './cuenta';
import {
  cartillaDeGrupo,
  hoyCo,
  identidadColegio,
  type GrupoDoc,
  type Nino,
  type Paquete,
} from './docente';
import { Cara, fechaCorta } from './docenteComun';
import { Icono } from './Icono';
import { gradosDelGrupo, soloTransicion, useMapaMultigrado } from './gradosGrupo';
import { AvisoColaRegistro } from './AvisoColaRegistro';
import {
  ajustarUmbralEscala,
  cargarEscalaColegio,
  desempenoDe,
  ESCALA_SUGERIDA,
  esEscalaSugerida,
  guardarEscalaColegio,
  limitesUmbral,
  opcionesDecimas,
  puedeEditarEscala,
  rangosDeEscala,
  TEXTOS_ESCALA,
  type EscalaDesempeno,
} from './escala';
import {
  cargarNotasPeriodo,
  cargarSugerenciasNotas,
  formatearNota,
  guardarNotasPeriodo,
  leerPeriodos,
  MATERIAS_SUGERIDAS,
  materiaPorCartilla,
  parsearNota,
  periodoActual,
  publicarNotasPeriodo,
  useColaRegistro,
  type FilaNotaPeriodo,
  type NotaEntrada,
} from './registro';

interface BorradorFila {
  valorTexto: string;
  observacion: string;
  publicada: boolean;
  modificada: boolean;
}

const PRESETS_NOTA = ['3.0', '3.5', '4.0', '4.5', '5.0'];

interface PropsNotas {
  grupo: GrupoDoc;
  ninos: Nino[];
  paquete: Paquete;
  docente?: string;
  sinRed: boolean;
  soloLectura?: boolean;
}

/**
 * En transición no se ponen notas ni se pierde el año: el avance se describe con palabras
 * (Decreto 1411 de 2022, artículo 2.3.3.2.2.3.4 del Decreto 1075 de 2015). Ese grupo va al informe por
 * dimensiones; uno multigrado sigue con su planilla y un recordatorio.
 */
export function PanelNotas(props: PropsNotas) {
  const { grupo, soloLectura } = props;
  useTitulo(`Notas · ${grupo.nombre}`);
  const mapa = useMapaMultigrado();
  const conTransicion = gradosDelGrupo(grupo, mapa).includes('Preescolar');
  const informe = `/docente/grupos/${encodeURIComponent(grupo.id)}/informe`;
  if (soloTransicion(grupo, mapa))
    return (
      <>
        <Encabezado titulo={`Notas del periodo · ${grupo.nombre}`} volver={volverDe(grupo, soloLectura)} />
        <Panel>
          <Vacio
            titulo="En transición no se ponen notas"
            texto="El avance de cada niño se cuenta con palabras, en sus seis dimensiones, y todos pasan a primero. En el informe del periodo ya están las frases para describirlo."
          >
            <Boton variante="primario" icono="documento" ruta={informe}>
              Abrir el informe del periodo
            </Boton>
          </Vacio>
        </Panel>
      </>
    );
  return (
    <PlanillaNotas
      {...props}
      recordatorio={
        conTransicion && (
          <p className="nota no-imprimir">
            Los niños de transición no llevan nota, porque su avance se describe con palabras. <Enlace ruta={informe}>Abrir el informe del periodo</Enlace>
          </p>
        )
      }
    />
  );
}

const volverDe = (grupo: GrupoDoc, soloLectura?: boolean) =>
  soloLectura
    ? { ruta: '/docente/grupos', etiqueta: 'Mis grupos' }
    : { ruta: `/docente/grupos/${encodeURIComponent(grupo.id)}`, etiqueta: `Grupo ${grupo.nombre}` };

function PlanillaNotas({ grupo, ninos, paquete, docente, sinRed, soloLectura = false, recordatorio }: PropsNotas & { recordatorio?: ReactNode }) {
  const hoy = hoyCo();
  const periodos = useMemo(() => leerPeriodos(Number(hoy.slice(0, 4))), [hoy]);
  const [periodo, setPeriodo] = useState<number>(() => {
    const pedido = Number(new URLSearchParams(location.search).get('periodo'));
    return Number.isInteger(pedido) && pedido >= 1 && pedido <= 4 ? pedido : periodoActual(periodos, hoy);
  });
  const [materiaBase, setMateriaBase] = useState<string>(() => {
    const pedida = new URLSearchParams(location.search).get('materia')?.trim();
    if (!pedida) return materiaPorCartilla(cartillaDeGrupo(grupo));
    return (MATERIAS_SUGERIDAS as readonly string[]).includes(pedida) ? pedida : '__otra__';
  });
  const [otraMateria, setOtraMateria] = useState(() => {
    const pedida = new URLSearchParams(location.search).get('materia')?.trim();
    if (!pedida || (MATERIAS_SUGERIDAS as readonly string[]).includes(pedida)) return '';
    return pedida;
  });
  const materia = materiaBase === '__otra__' ? otraMateria.trim() || 'Otra materia' : materiaBase;

  const [filtro, setFiltro] = useState<'todos' | 'faltan' | 'sin-publicar'>('todos');
  const [borradores, setBorradores] = useState<Record<string, BorradorFila>>({});
  const [modoVarios, setModoVarios] = useState(false);
  const [elegidos, setElegidos] = useState<string[]>([]);
  const [notaMasiva, setNotaMasiva] = useState('4.5');
  const [separadorCopia, setSeparadorCopia] = useState<'.' | ','>(',');
  const [guardando, setGuardando] = useState(false);
  const [publicando, setPublicando] = useState(false);
  const [aviso, setAviso] = useState<{ ok: boolean; texto: string } | null>(null);
  const [copiado, setCopiado] = useState(false);
  const [respaldoCopiar, setRespaldoCopiar] = useState<string | null>(null);
  const [escala, setEscala] = useState<EscalaDesempeno>(() => ({ ...ESCALA_SUGERIDA }));
  const [guardandoEscala, setGuardandoEscala] = useState(false);
  const [avisoEscala, setAvisoEscala] = useState<{ ok: boolean; texto: string } | null>(null);

  const cuenta = useCuenta();
  const puedeEditarRangos =
    cuenta.tipo === 'dentro' &&
    puedeEditarEscala(cuenta.perfil.rol) &&
    !soloLectura &&
    Boolean(grupo.colegio_id);

  const rangosEscala = useMemo(() => rangosDeEscala(escala), [escala]);
  const escalaEsSugerida = useMemo(() => esEscalaSugerida(escala), [escala]);
  const limBasico = useMemo(() => limitesUmbral(escala, 'minBasico'), [escala]);
  const limAlto = useMemo(() => limitesUmbral(escala, 'minAlto'), [escala]);
  const limSuperior = useMemo(() => limitesUmbral(escala, 'minSuperior'), [escala]);

  const inputsNotaRef = useRef<Record<string, HTMLInputElement | null>>({});
  const colaReg = useColaRegistro();

  const ids = useMemo(() => ninos.map((n) => n.id), [ninos]);
  const rango = periodos[String(periodo)] ?? periodos['1'];

  const notasCarga = useCarga(
    () => cargarNotasPeriodo(grupo.id, ids, periodo, materia),
    `notas-${grupo.id}-${periodo}-${materia}-${ids.length}`,
  );
  const sugCarga = useCarga(
    () => cargarSugerenciasNotas(grupo, ninos, rango),
    `notas-sug-${grupo.id}-${rango.desde}-${rango.hasta}-${ids.length}`,
  );
  const identidadCarga = useCarga(
    () => identidadColegio(grupo.colegio_id).catch(() => null),
    `identidad-notas-${grupo.colegio_id}`,
  );
  const escalaCarga = useCarga(
    () => cargarEscalaColegio(grupo.colegio_id),
    `escala-colegio-${grupo.colegio_id}`,
  );

  useEffect(() => {
    if (!escalaCarga.datos) return;
    setEscala(escalaCarga.datos.escala);
  }, [escalaCarga.datos]);

  const aplicarCambioEscala = async (siguiente: EscalaDesempeno) => {
    setEscala(siguiente);
    if (!puedeEditarRangos || !grupo.colegio_id) return;
    setGuardandoEscala(true);
    setAvisoEscala(null);
    try {
      const res = await guardarEscalaColegio(grupo.colegio_id, siguiente);
      setEscala(res.escala);
      if (res.enNube) {
        setAvisoEscala({
          ok: true,
          texto: 'Los rangos del colegio quedaron guardados en la nube para todos los docentes.',
        });
      } else if (res.pendiente) {
        setAvisoEscala({
          ok: true,
          texto: 'Sin señal: los rangos quedaron guardados en este aparato y subirán solos al volver internet.',
        });
      } else {
        setAvisoEscala({
          ok: true,
          texto: 'La tabla de escalas en la nube no responde en este momento, así que el ajuste se conserva solo en este aparato.',
        });
      }
    } catch (e) {
      setAvisoEscala({ ok: false, texto: textoAccion(e) });
    } finally {
      setGuardandoEscala(false);
    }
  };

  // Al cargar notas de la materia/periodo, inicializa el estado editable de la planilla.
  useEffect(() => {
    if (!notasCarga.datos) return;
    const porId = new Map<string, FilaNotaPeriodo>(
      notasCarga.datos.notas.map((f) => [f.estudiante_id, f]),
    );
    const next: Record<string, BorradorFila> = {};
    for (const n of ninos) {
      const f = porId.get(n.id);
      next[n.id] = {
        valorTexto: f && Number.isFinite(Number(f.valor)) ? formatearNota(Number(f.valor), '.') : '',
        observacion: f?.observacion ?? '',
        publicada: Boolean(f?.publicada),
        modificada: false,
      };
    }
    setBorradores(next);
    setElegidos([]);
    setAviso(null);
  }, [notasCarga.datos, ninos]);

  useEffect(() => {
    if (!copiado) return;
    const t = window.setTimeout(() => setCopiado(false), 2600);
    return () => window.clearTimeout(t);
  }, [copiado]);

  const sugerencias = sugCarga.datos ?? {};
  const falta024 = notasCarga.datos?.activoEnNube === false || colaReg.falta024;

  const volver = volverDe(grupo, soloLectura);

  const filaDe = (id: string): BorradorFila =>
    borradores[id] ?? { valorTexto: '', observacion: '', publicada: false, modificada: false };

  const actualizarValor = (id: string, valorTexto: string) => {
    setBorradores((prev) => {
      const actual = prev[id] ?? { valorTexto: '', observacion: '', publicada: false, modificada: false };
      return {
        ...prev,
        [id]: {
          ...actual,
          valorTexto,
          publicada: false,
          modificada: true,
        },
      };
    });
  };

  const actualizarObs = (id: string, observacion: string) => {
    setBorradores((prev) => {
      const actual = prev[id] ?? { valorTexto: '', observacion: '', publicada: false, modificada: false };
      return {
        ...prev,
        [id]: {
          ...actual,
          observacion,
          publicada: false,
          modificada: true,
        },
      };
    });
  };

  // Estadísticas y validaciones de la planilla
  const resumenPlanilla = useMemo(() => {
    let listas = 0;
    let invalidas = 0;
    let publicadas = 0;
    let pendientesGuardar = 0;
    for (const n of ninos) {
      const f = borradores[n.id];
      if (!f) continue;
      if (f.modificada) pendientesGuardar++;
      if (!f.valorTexto.trim()) continue;
      const num = parsearNota(f.valorTexto);
      if (num === null) invalidas++;
      else {
        listas++;
        if (f.publicada) publicadas++;
      }
    }
    return { listas, invalidas, publicadas, pendientesGuardar };
  }, [ninos, borradores]);

  const ninosVisibles = useMemo(() => {
    return ninos.filter((n) => {
      const f = borradores[n.id];
      const tieneNota = f ? parsearNota(f.valorTexto) !== null : false;
      if (filtro === 'faltan') return !tieneNota;
      if (filtro === 'sin-publicar') return tieneNota && !f?.publicada;
      return true;
    });
  }, [ninos, borradores, filtro]);

  const aplicarNotaMasiva = (soloVacias: boolean) => {
    const num = parsearNota(notaMasiva);
    if (num === null) {
      setAviso({ ok: false, texto: 'Escriba una nota válida entre 1.0 y 5.0 para aplicarla.' });
      return;
    }
    const objetivos = soloVacias
      ? ninos.filter((n) => !filaDe(n.id).valorTexto.trim()).map((n) => n.id)
      : elegidos;
    if (!objetivos.length) {
      setAviso({
        ok: false,
        texto: soloVacias
          ? 'Todos los niños ya tienen una nota escrita.'
          : 'Seleccione al menos un niño para aplicar esa nota.',
      });
      return;
    }
    const texto = formatearNota(num, '.');
    setBorradores((prev) => {
      const next = { ...prev };
      for (const id of objetivos) {
        const actual = next[id] ?? { valorTexto: '', observacion: '', publicada: false, modificada: false };
        next[id] = { ...actual, valorTexto: texto, publicada: false, modificada: true };
      }
      return next;
    });
    setAviso({
      ok: true,
      texto: `Se puso ${texto} a ${objetivos.length} ${objetivos.length === 1 ? 'niño' : 'niños'}; toque Guardar notas para confirmar.`,
    });
    if (!soloVacias) {
      setElegidos([]);
      setModoVarios(false);
    }
  };

  const aplicarSugerenciasVacias = () => {
    let aplicadas = 0;
    setBorradores((prev) => {
      const next = { ...prev };
      for (const n of ninos) {
        const actual = next[n.id] ?? { valorTexto: '', observacion: '', publicada: false, modificada: false };
        if (actual.valorTexto.trim()) continue;
        const sug = sugerencias[n.id];
        if (!sug) continue;
        next[n.id] = {
          ...actual,
          valorTexto: formatearNota(sug.nota, '.'),
          publicada: false,
          modificada: true,
        };
        aplicadas++;
      }
      return next;
    });
    setAviso(
      aplicadas > 0
        ? {
            ok: true,
            texto: `Se llenaron ${aplicadas} ${aplicadas === 1 ? 'nota sugerida' : 'notas sugeridas'}; puede cambiar cualquiera antes de guardar.`,
          }
        : {
            ok: false,
            texto: 'No había casillas vacías con actividad registrada en este periodo para sugerir.',
          },
    );
  };

  const construirPayload = (): { ok: true; notas: NotaEntrada[] } | { ok: false; error: string } => {
    const notas: NotaEntrada[] = [];
    for (const n of ninos) {
      const f = filaDe(n.id);
      if (!f.valorTexto.trim()) continue;
      const num = parsearNota(f.valorTexto);
      if (num === null) {
        return {
          ok: false,
          error: `Revise la nota de ${n.apodo}: debe estar entre 1.0 y 5.0.`,
        };
      }
      notas.push({ estudiante: n.id, valor: num, observacion: f.observacion.trim() });
    }
    return { ok: true, notas };
  };

  const guardar = async (): Promise<boolean> => {
    const validado = construirPayload();
    if (!validado.ok) {
      setAviso({ ok: false, texto: validado.error });
      return false;
    }
    if (!validado.notas.length) {
      setAviso({ ok: false, texto: 'Escriba al menos una nota antes de guardar.' });
      return false;
    }
    setGuardando(true);
    setAviso(null);
    try {
      const res = await guardarNotasPeriodo(grupo.id, periodo, materia, validado.notas);
      setBorradores((prev) => {
        const next = { ...prev };
        for (const n of validado.notas) {
          if (next[n.estudiante]) next[n.estudiante] = { ...next[n.estudiante], modificada: false };
        }
        return next;
      });
      if (res.falta024) {
        setAviso({
          ok: true,
          texto: 'Notas guardadas en este aparato (la nube se activa con la próxima actualización).',
        });
      } else if (res.enNube) {
        setAviso({
          ok: true,
          texto: `Se guardaron ${validado.notas.length} ${validado.notas.length === 1 ? 'nota' : 'notas'} de ${materia} (Periodo ${periodo}).`,
        });
      } else {
        setAviso(null);
      }
      return true;
    } catch (e) {
      setAviso({ ok: false, texto: textoAccion(e) });
      return false;
    } finally {
      setGuardando(false);
    }
  };

  const cambiarPublicacion = async (publicar: boolean) => {
    if (sinRed) {
      setAviso({ ok: false, texto: 'Necesita internet para publicar o retirar notas para las familias.' });
      return;
    }
    if (publicar && resumenPlanilla.pendientesGuardar > 0) {
      const ok = await guardar();
      if (!ok) return;
    }
    setPublicando(true);
    setAviso(null);
    try {
      const res = await publicarNotasPeriodo(grupo.id, periodo, materia, publicar);
      if (res.falta024) {
        setAviso({
          ok: false,
          texto: 'Publicar las notas para las familias estará disponible con la próxima actualización.',
        });
      } else {
        setBorradores((prev) => {
          const next = { ...prev };
          for (const n of ninos) {
            if (next[n.id] && parsearNota(next[n.id].valorTexto) !== null) {
              next[n.id] = { ...next[n.id], publicada: publicar, modificada: false };
            }
          }
          return next;
        });
        setAviso({
          ok: true,
          texto: publicar
            ? `Las notas de ${materia} del periodo ${periodo} ya están visibles para las familias.`
            : `Se retiró la publicación de ${materia} (Periodo ${periodo}); las familias ya no las ven.`,
        });
      }
    } catch (e) {
      setAviso({ ok: false, texto: textoAccion(e) });
    } finally {
      setPublicando(false);
    }
  };

  // Copia la columna exacta de notas en el orden alfabético de la lista para pegar en Web Colegios.
  const copiarColumnaWebColegios = async () => {
    const lineas = ninos.map((n) => {
      const num = parsearNota(filaDe(n.id).valorTexto);
      return num === null ? '' : formatearNota(num, separadorCopia);
    });
    const texto = lineas.join('\n');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('sin-portapapeles');
      await navigator.clipboard.writeText(texto);
      setRespaldoCopiar(null);
      setCopiado(true);
    } catch {
      setCopiado(false);
      setRespaldoCopiar(texto);
    }
  };

  const saltarSiguiente = (indiceActual: number) => {
    const siguiente = ninosVisibles[indiceActual + 1];
    if (siguiente) {
      const input = inputsNotaRef.current[siguiente.id];
      input?.focus();
      input?.select();
    }
  };

  const haySugerencias = Object.keys(sugerencias).length > 0;
  const todasPublicadas = resumenPlanilla.listas > 0 && resumenPlanilla.publicadas === resumenPlanilla.listas;

  return (
    <>
      <div className="no-imprimir">
        <Encabezado
          titulo={`Notas del periodo · ${grupo.nombre}`}
          meta="Escriba la nota (1.0 a 5.0) y una observación corta, copie la columna para Web Colegios o publíquelas para las familias."
          volver={volver}
        />
      </div>

      {recordatorio}

      {falta024 && (
        <p className="nota no-imprimir" role="status">
          Las notas en la nube y su publicación para familias se activan con la próxima actualización; mientras tanto puede llenar la planilla aquí, copiarla para Web Colegios e imprimirla.
        </p>
      )}

      <AvisoColaRegistro
        tipo="notas"
        cantidad={colaReg.notasPorSubir}
        ocultar={falta024}
        alSubir={notasCarga.recargar}
      />

      <div className="no-imprimir">
      <Panel titulo="Periodo y materia">
        <div className="reg-chips" role="group" aria-label="Elegir periodo">
          {[1, 2, 3, 4].map((num) => (
            <button
              key={num}
              type="button"
              className="reg-chip"
              aria-pressed={periodo === num}
              onClick={() => setPeriodo(num)}
            >
              Periodo {num}
            </button>
          ))}
        </div>

        <div className="reg-barra-controles">
          <div className="campo">
            <label htmlFor="notas-materia">Materia</label>
            <select
              id="notas-materia"
              value={materiaBase}
              onChange={(e) => setMateriaBase(e.target.value)}
            >
              {MATERIAS_SUGERIDAS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
              <option value="__otra__">Otra materia…</option>
            </select>
          </div>
          {materiaBase === '__otra__' && (
            <div className="campo">
              <label htmlFor="notas-otra-materia">Nombre de la materia</label>
              <input
                id="notas-otra-materia"
                type="text"
                maxLength={40}
                placeholder="Ej. Geometría"
                value={otraMateria}
                onChange={(e) => setOtraMateria(e.target.value)}
              />
            </div>
          )}
        </div>

        <div className="notas-progreso">
          <span className="notas-progreso__cifra">
            {resumenPlanilla.listas} de {ninos.length} listas
          </span>
          <span className="reg-chips">
            {todasPublicadas ? (
              <span className="reg-insignia reg-insignia--ok">Publicadas para familias</span>
            ) : resumenPlanilla.publicadas > 0 ? (
              <span className="reg-insignia reg-insignia--aviso">
                {resumenPlanilla.publicadas} publicadas · {resumenPlanilla.listas - resumenPlanilla.publicadas} sin publicar
              </span>
            ) : (
              <span className="reg-insignia">Sin publicar todavía</span>
            )}
          </span>
        </div>

        {!soloLectura && ninos.length > 0 && (
          <div className="notas-masiva">
            <p className="meta">
              <strong>Ayudas rápidas:</strong> ponga la misma nota a varios o use las sugerencias según las misiones y calcomanías del periodo ({fechaCorta(rango.desde)} a {fechaCorta(rango.hasta)}). Siempre puede cambiar cualquier valor.
            </p>
            <div className="notas-masiva__fila">
              <input
                type="text"
                inputMode="decimal"
                className="notas-input-num"
                aria-label="Nota para aplicar a varios"
                value={notaMasiva}
                onChange={(e) => setNotaMasiva(e.target.value)}
              />
              <div className="reg-chips">
                {PRESETS_NOTA.map((v) => (
                  <button
                    key={v}
                    type="button"
                    className="reg-chip"
                    aria-pressed={notaMasiva === v}
                    onClick={() => setNotaMasiva(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <div className="notas-masiva__fila">
              <Boton variante="secundario" onClick={() => aplicarNotaMasiva(true)}>
                Poner {notaMasiva} a las vacías
              </Boton>
              <Boton
                variante="secundario"
                onClick={() => {
                  setModoVarios((m) => !m);
                  setElegidos([]);
                }}
              >
                {modoVarios ? 'Cancelar selección' : 'Elegir niños para esta nota'}
              </Boton>
              {modoVarios && elegidos.length > 0 && (
                <Boton variante="primario" onClick={() => aplicarNotaMasiva(false)}>
                  Poner {notaMasiva} a {elegidos.length}
                </Boton>
              )}
              {haySugerencias && (
                <Boton variante="secundario" icono="estrella" onClick={aplicarSugerenciasVacias}>
                  Aplicar sugerencias a las vacías
                </Boton>
              )}
            </div>
          </div>
        )}

        <details className="notas-escala">
          <summary className="notas-escala__resumen">
            <span className="notas-escala__titulo">
              <Icono nombre="siguiente" tam={18} />
              <span>{TEXTOS_ESCALA.titulo}</span>
            </span>
            {!escalaEsSugerida && (
              <span className="reg-insignia reg-insignia--aviso">{TEXTOS_ESCALA.propia}</span>
            )}
          </summary>
          <div className="notas-escala__cuerpo">
            <p className="meta">
              {puedeEditarRangos
                ? TEXTOS_ESCALA.editar
                : escalaCarga.datos?.activoEnNube === false
                  ? TEXTOS_ESCALA.sinNube
                  : escalaEsSugerida
                    ? TEXTOS_ESCALA.sugerida
                    : TEXTOS_ESCALA.delColegio}
            </p>
            <ul className="notas-escala__rangos" aria-label="Notas que corresponden a cada nivel">
              {rangosEscala.map((r) => (
                <li key={r.nivel} className="notas-escala__rango">
                  <span className={`nota-desempeno nota-desempeno--${r.nivel}`}>{r.etiqueta}</span>
                  <span className="notas-escala__intervalo">
                    {formatearNota(r.min, ',')} a {formatearNota(r.max, ',')}
                  </span>
                </li>
              ))}
            </ul>
            {puedeEditarRangos && (
              <>
                <div className="notas-escala__controles">
                  <div className="campo">
                    <label htmlFor="escala-min-basico">Mínimo de Básico</label>
                    <select
                      id="escala-min-basico"
                      disabled={guardandoEscala}
                      value={escala.minBasico.toFixed(1)}
                      onChange={(e) =>
                        void aplicarCambioEscala(
                          ajustarUmbralEscala(escala, 'minBasico', Number(e.target.value)),
                        )
                      }
                    >
                      {opcionesDecimas(limBasico.min, limBasico.max).map((v) => (
                        <option key={v} value={v.toFixed(1)}>
                          {formatearNota(v, ',')}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="campo">
                    <label htmlFor="escala-min-alto">Mínimo de Alto</label>
                    <select
                      id="escala-min-alto"
                      disabled={guardandoEscala}
                      value={escala.minAlto.toFixed(1)}
                      onChange={(e) =>
                        void aplicarCambioEscala(
                          ajustarUmbralEscala(escala, 'minAlto', Number(e.target.value)),
                        )
                      }
                    >
                      {opcionesDecimas(limAlto.min, limAlto.max).map((v) => (
                        <option key={v} value={v.toFixed(1)}>
                          {formatearNota(v, ',')}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="campo">
                    <label htmlFor="escala-min-superior">Mínimo de Superior</label>
                    <select
                      id="escala-min-superior"
                      disabled={guardandoEscala}
                      value={escala.minSuperior.toFixed(1)}
                      onChange={(e) =>
                        void aplicarCambioEscala(
                          ajustarUmbralEscala(escala, 'minSuperior', Number(e.target.value)),
                        )
                      }
                    >
                      {opcionesDecimas(limSuperior.min, limSuperior.max).map((v) => (
                        <option key={v} value={v.toFixed(1)}>
                          {formatearNota(v, ',')}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <Boton
                    variante="secundario"
                    disabled={escalaEsSugerida || guardandoEscala}
                    onClick={() => void aplicarCambioEscala({ ...ESCALA_SUGERIDA })}
                  >
                    {TEXTOS_ESCALA.volver}
                  </Boton>
                </div>
                {avisoEscala && (
                  <p
                    className={`mensaje ${avisoEscala.ok ? 'mensaje--ok' : 'mensaje--error'}`}
                    role={avisoEscala.ok ? 'status' : 'alert'}
                  >
                    {avisoEscala.texto}
                  </p>
                )}
              </>
            )}
          </div>
        </details>

        {aviso && (
          <p
            className={`mensaje ${aviso.ok ? 'mensaje--ok' : 'mensaje--error'}`}
            role={aviso.ok ? 'status' : 'alert'}
          >
            {aviso.texto}
          </p>
        )}
      </Panel>
      </div>

      <Cargado carga={notasCarga}>
        {() =>
          ninos.length === 0 ? (
            <div className="no-imprimir">
              <Panel>
                <Vacio
                  titulo={`Todavía no hay niños en ${grupo.nombre}`}
                  texto="Agregue los niños del grupo para registrar sus notas del periodo y copiarlas a Web Colegios."
                >
                  {!soloLectura && (
                    <Boton variante="primario" icono="crear" ruta={`/docente/grupos/${encodeURIComponent(grupo.id)}`}>
                      Agregar niños
                    </Boton>
                  )}
                </Vacio>
              </Panel>
            </div>
          ) : (
            <>
              <div className="no-imprimir">
              <Panel
                titulo={`Planilla · ${materia}`}
                fin={
                  <div className="reg-chips" role="group" aria-label="Filtrar planilla">
                    <button
                      type="button"
                      className="reg-chip"
                      aria-pressed={filtro === 'todos'}
                      onClick={() => setFiltro('todos')}
                    >
                      Todos ({ninos.length})
                    </button>
                    <button
                      type="button"
                      className="reg-chip"
                      aria-pressed={filtro === 'faltan'}
                      onClick={() => setFiltro('faltan')}
                    >
                      Faltan ({ninos.length - resumenPlanilla.listas})
                    </button>
                    <button
                      type="button"
                      className="reg-chip"
                      aria-pressed={filtro === 'sin-publicar'}
                      onClick={() => setFiltro('sin-publicar')}
                    >
                      Sin publicar ({Math.max(0, resumenPlanilla.listas - resumenPlanilla.publicadas)})
                    </button>
                  </div>
                }
                filas
              >
                <ul className="notas-lista">
                  {ninosVisibles.map((n, idx) => {
                    const f = filaDe(n.id);
                    const sug = sugerencias[n.id];
                    const des = desempenoDe(f.valorTexto, escala);
                    const invalida = f.valorTexto.trim() !== '' && parsearNota(f.valorTexto) === null;
                    const seleccionado = elegidos.includes(n.id);
                    return (
                      <li key={n.id} className="nota-fila">
                        <div className="nota-fila__nino">
                          {modoVarios && !soloLectura && (
                            <label className="casilla" title={`Seleccionar a ${n.apodo}`}>
                              <input
                                type="checkbox"
                                checked={seleccionado}
                                aria-label={`Seleccionar a ${n.apodo}`}
                                onChange={() =>
                                  setElegidos((prev) =>
                                    prev.includes(n.id) ? prev.filter((x) => x !== n.id) : [...prev, n.id],
                                  )
                                }
                              />
                              <span className="casilla__caja" aria-hidden="true">
                                <Icono nombre="marca" />
                              </span>
                            </label>
                          )}
                          <Cara paquete={paquete} avatar={n.avatar} className="cara-d--32" />
                          <div className="nota-fila__nombre">
                            <strong>{n.apodo}</strong>
                            {sug && (
                              <span className="meta">
                                {sug.misiones} {sug.misiones === 1 ? 'misión' : 'misiones'} · {sug.calcomanias}{' '}
                                {sug.calcomanias === 1 ? 'calcomanía' : 'calcomanías'}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="nota-fila__nota-bloque">
                          <input
                            ref={(el) => {
                              inputsNotaRef.current[n.id] = el;
                            }}
                            type="text"
                            inputMode="decimal"
                            disabled={soloLectura}
                            placeholder="1.0–5.0"
                            aria-label={`Nota de ${n.apodo} en ${materia}`}
                            className={`notas-input-num${invalida ? ' notas-input-num--error' : ''}`}
                            value={f.valorTexto}
                            onChange={(e) => actualizarValor(n.id, e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                saltarSiguiente(idx);
                              }
                            }}
                          />
                          {des && (
                            <span className={`nota-desempeno nota-desempeno--${des.nivel}`}>
                              {des.etiqueta}
                            </span>
                          )}
                          {sug && !soloLectura && (
                            <button
                              type="button"
                              className="nota-fila__sug"
                              title="Tocar para poner la nota sugerida"
                              onClick={() => actualizarValor(n.id, formatearNota(sug.nota, '.'))}
                            >
                              Sugerida: {formatearNota(sug.nota, '.')}
                            </button>
                          )}
                        </div>

                        <input
                          type="text"
                          className="nota-fila__obs"
                          disabled={soloLectura}
                          maxLength={180}
                          placeholder="Observación corta (opcional)…"
                          aria-label={`Observación de ${n.apodo} en ${materia}`}
                          value={f.observacion}
                          onChange={(e) => actualizarObs(n.id, e.target.value)}
                        />

                        <div>
                          {invalida ? (
                            <span className="reg-insignia reg-insignia--peligro">Use 1.0 a 5.0</span>
                          ) : f.modificada ? (
                            <span className="reg-insignia reg-insignia--aviso">Sin guardar</span>
                          ) : f.publicada ? (
                            <span className="reg-insignia reg-insignia--ok">Publicada</span>
                          ) : f.valorTexto.trim() ? (
                            <span className="reg-insignia">Sin publicar</span>
                          ) : (
                            <span className="meta">—</span>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </Panel>
              </div>

              <AvisoColaRegistro
                tipo="notas"
                cantidad={colaReg.notasPorSubir}
                ocultar={falta024}
                alSubir={notasCarga.recargar}
              />

              {/* Barra fija con guardar, copiar para Web Colegios, imprimir y publicar */}
              <div className="notas-barra-acciones no-imprimir" role="region" aria-label="Acciones de la planilla">
                {!soloLectura && (
                  <Boton
                    variante="primario"
                    icono="guardado"
                    disabled={guardando || resumenPlanilla.invalidas > 0}
                    onClick={() => void guardar()}
                  >
                    {guardando ? 'Guardando…' : 'Guardar notas'}
                  </Boton>
                )}

                <Boton icono={copiado ? 'marca' : 'copiar'} onClick={() => void copiarColumnaWebColegios()}>
                  {copiado ? 'Columna copiada' : 'Copiar columna para Web Colegios'}
                </Boton>

                <button
                  type="button"
                  className="reg-chip"
                  title="Cambiar entre coma y punto decimal al copiar para Web Colegios"
                  onClick={() => setSeparadorCopia((s) => (s === ',' ? '.' : ','))}
                >
                  Decimal: {separadorCopia === ',' ? 'coma (4,5)' : 'punto (4.5)'}
                </button>

                <Boton icono="imprimir" onClick={() => window.print()}>
                  Imprimir planilla
                </Boton>

                {!soloLectura && (
                  todasPublicadas ? (
                    <Boton
                      disabled={publicando || sinRed}
                      onClick={() => void cambiarPublicacion(false)}
                    >
                      {publicando ? 'Retirando…' : 'Retirar publicación'}
                    </Boton>
                  ) : (
                    <Boton
                      variante="secundario"
                      disabled={publicando || sinRed || resumenPlanilla.listas === 0}
                      onClick={() => void cambiarPublicacion(true)}
                    >
                      {publicando ? 'Publicando…' : 'Publicar para familias'}
                    </Boton>
                  )
                )}
              </div>

              {respaldoCopiar !== null && (
                <div className="no-imprimir">
                  <Panel titulo="Columna lista para Web Colegios">
                    <p className="meta">
                      Mantenga presionado y copie esta columna; va en el orden alfabético exacto de la lista.
                    </p>
                    <div className="campo">
                      <textarea
                        readOnly
                        rows={Math.min(12, Math.max(4, ninos.length))}
                        value={respaldoCopiar}
                        aria-label="Columna de notas para Web Colegios"
                        onFocus={(e) => e.currentTarget.select()}
                      />
                    </div>
                    <Boton onClick={() => setRespaldoCopiar(null)}>Cerrar</Boton>
                  </Panel>
                </div>
              )}

              {/* Planilla limpia exclusiva para impresión */}
              <section className="notas-planilla-imprimir" aria-label="Planilla de notas para imprimir">
                <h2>
                  {identidadCarga.datos?.nombre ?? 'Institución educativa'} · Planilla de notas
                </h2>
                <p>
                  <strong>Grupo:</strong> {grupo.nombre} · <strong>Materia:</strong> {materia} ·{' '}
                  <strong>Periodo:</strong> {periodo} ({fechaCorta(rango.desde)} a {fechaCorta(rango.hasta)})
                  {docente ? ` · Docente: ${docente}` : ''}
                </p>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">Estudiante</th>
                      <th scope="col" className="num">Nota</th>
                      <th scope="col" className="desempeno">Desempeño</th>
                      <th scope="col">Observación</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ninos.map((n, i) => {
                      const f = filaDe(n.id);
                      const num = parsearNota(f.valorTexto);
                      const des = num === null ? null : desempenoDe(num, escala);
                      return (
                        <tr key={n.id}>
                          <td className="num">{i + 1}</td>
                          <td>{n.apodo}</td>
                          <td className="num">{num === null ? '—' : formatearNota(num, separadorCopia)}</td>
                          <td className="desempeno">{des ? des.etiqueta : ''}</td>
                          <td>{f.observacion || ''}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                <p className="notas-planilla-imprimir__escala">
                  <strong>{TEXTOS_ESCALA.titulo}:</strong>{' '}
                  {rangosEscala
                    .map((r) => `${r.etiqueta} ${formatearNota(r.min, ',')} a ${formatearNota(r.max, ',')}`)
                    .join(' · ')}
                </p>
                <p className="notas-planilla-imprimir__firma">
                  Firma del docente: ______________________________________ · Fecha de impresión: {fechaCorta(hoy)}
                </p>
              </section>
            </>
          )
        }
      </Cargado>
    </>
  );
}
