// «Tareas para casa» de la Sala del docente: el catálogo de juegos 3D (/mundo/juegos3d.json) para
// dejar cualquiera de tarea. Se carga aparte (React.lazy desde Sala.tsx) para no engordar el paquete
// principal. Diseño aprobado: poca letra, un solo botón por tarjeta.
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { claveMateria as claveMateriaToken, EtiquetaMateria } from '../adultos/base';
import { Icono } from '../adultos/Icono';
import { textoAccion } from '../adultos/comun';
import { cartillaDeGrupo, hoyCo, type GrupoDoc } from '../adultos/docente';
import { asignarTarea3d, faltaMigracion } from '../adultos/tareas';
import { navegar } from '../navegacion';
import {
  cargarCatalogo3D,
  validarParametros,
  type EstadoCatalogo3D,
  type Juego3D,
} from './catalogo3d';

const MATERIAS = ['Matemáticas', 'Español', 'Inglés', 'Artística'];
const GRADOS: [number, string][] = [[0, 'Transición'], [1, '1.º'], [2, '2.º'], [3, '3.º'], [4, '4.º'], [5, '5.º']];
const PAGINA = 12;

const NOMBRE_MATERIA: Record<string, string> = { matematicas: 'Matemáticas', espanol: 'Español', ingles: 'Inglés', artistica: 'Artística' };

/** Grado de un grupo como número de cartilla (Preescolar = 0). */
const gradoDe = (g: GrupoDoc) => (g.grado === 'Preescolar' ? 0 : parseInt(g.grado, 10));
const materiaDe = (g: GrupoDoc) => NOMBRE_MATERIA[cartillaDeGrupo(g).replace(/-\d+$/, '')] ?? '';
const nombreGrado = (n: number) => GRADOS.find(([v]) => v === n)?.[1] ?? String(n);

/** Recorta una descripción a 10 palabras como máximo (diseño aprobado: poca letra). */
const corta = (t: string | undefined) => {
  const p = (t ?? '').split(/\s+/).filter(Boolean);
  return p.length > 10 ? `${p.slice(0, 10).join(' ')}…` : p.join(' ');
};

const normalizar = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

interface Props {
  grupos: GrupoDoc[];
  /** Ya se terminó de pedir los grupos (con o sin ellos): hasta entonces no se muestran los juegos. */
  gruposListos: boolean;
  /** Periodo en curso (1 a 4), valor inicial del filtro. */
  periodoHoy: number;
  /** Juego que ya viene escogido desde el pensum. */
  abrir?: string;
}

export function TareasCasa3D({ grupos, gruposListos, periodoHoy, abrir }: Props) {
  const [catalogo, setCatalogo] = useState<EstadoCatalogo3D | null>(null);
  const [intento, setIntento] = useState(0);
  const [grupoId, setGrupoId] = useState('');
  const [materia, setMateria] = useState('');
  const [grado, setGrado] = useState('');
  const [periodo, setPeriodo] = useState('');
  const [visibles, setVisibles] = useState(PAGINA);
  const [elegido, setElegido] = useState<Juego3D | null>(null);
  const [listo, setListo] = useState<{ titulo: string; grupo: GrupoDoc } | null>(null);
  const inicializado = useRef(false);

  useEffect(() => {
    let vivo = true;
    setCatalogo(null);
    void cargarCatalogo3D(intento > 0).then((c) => vivo && setCatalogo(c));
    return () => {
      vivo = false;
    };
  }, [intento]);


  // El grupo elegido es el valor inicial de los filtros (materia, grado y periodo); el docente los cambia cuando quiera.
  const aplicarGrupo = (g: GrupoDoc | undefined) => {
    setMateria(g ? materiaDe(g) : '');
    setGrado(g && !Number.isNaN(gradoDe(g)) ? String(gradoDe(g)) : '');
    setPeriodo(g ? String(periodoHoy) : '');
    setVisibles(PAGINA);
  };
  useEffect(() => {
    if (inicializado.current || !grupos.length) return;
    inicializado.current = true;
    setGrupoId(grupos[0].id);
    aplicarGrupo(grupos[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [grupos]);

  const juegos = catalogo?.estado === 'listo' ? catalogo.juegos : [];

  const pedido = useRef(abrir);
  useEffect(() => {
    const j = gruposListos && pedido.current ? juegos.find((x) => x.id === pedido.current) : undefined;
    if (!j) return;
    pedido.current = '';
    const g = grupos.find((x) => gradoDe(x) === j.grado);
    if (g) setGrupoId(g.id);
    setMateria(j.materia);
    setGrado(String(j.grado));
    setPeriodo(j.periodo ? String(j.periodo) : '');
    setElegido(j);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [catalogo, gruposListos]);
  const filtrados = useMemo(
    () =>
      [...juegos].sort((a, b) => Number(b.tipo === 'minijuego') - Number(a.tipo === 'minijuego')).filter(
        (j) =>
          (!materia || normalizar(j.materia) === normalizar(materia)) &&
          (!grado || String(j.grado) === grado) &&
          // Los minijuegos no son de un periodo: se ofrecen siempre.
          (!periodo || j.periodo === undefined || String(j.periodo) === periodo),
      ),
    [juegos, materia, grado, periodo],
  );

  if (!catalogo || !gruposListos) {
    return (
      <p className="meta" role="status" aria-busy="true">
        Cargando los juegos 3D…
      </p>
    );
  }
  if (catalogo.estado === 'pronto') {
    return (
      <p className="meta" role="status">
        Pronto: los juegos 3D para dejar de tarea.
      </p>
    );
  }
  if (catalogo.estado === 'error') {
    return (
      <div role="alert">
        <p className="meta">No se pudieron cargar los juegos 3D. Revise su conexión.</p>
        <button type="button" className="boton boton--secundario" onClick={() => setIntento((n) => n + 1)}>
          Reintentar
        </button>
      </div>
    );
  }

  const cambiar = (f: { materia?: string; grado?: string; periodo?: string }) => {
    if (f.materia !== undefined) setMateria(f.materia);
    if (f.grado !== undefined) setGrado(f.grado);
    if (f.periodo !== undefined) setPeriodo(f.periodo);
    setVisibles(PAGINA);
  };

  return (
    <div className="tareas3d">
      <div className="tareas3d__filtros" role="group" aria-label="Filtrar juegos 3D">
        {grupos.length > 1 && (
          <select
            className="sala-select-sm"
            aria-label="Grupo para la tarea"
            value={grupoId}
            onChange={(e) => {
              setGrupoId(e.target.value);
              aplicarGrupo(grupos.find((g) => g.id === e.target.value));
            }}
          >
            {grupos.map((g) => (
              <option key={g.id} value={g.id}>
                Grupo {g.nombre}
              </option>
            ))}
          </select>
        )}
        <select className="sala-select-sm" aria-label="Filtrar juegos 3D por materia" value={materia} onChange={(e) => cambiar({ materia: e.target.value })}>
          <option value="">Todas las materias</option>
          {MATERIAS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <select className="sala-select-sm" aria-label="Filtrar juegos 3D por grado" value={grado} onChange={(e) => cambiar({ grado: e.target.value })}>
          <option value="">Todos los grados</option>
          {GRADOS.map(([v, n]) => (
            <option key={v} value={v}>
              {n}
            </option>
          ))}
        </select>
        <select className="sala-select-sm" aria-label="Filtrar juegos 3D por periodo" value={periodo} onChange={(e) => cambiar({ periodo: e.target.value })}>
          <option value="">Todos los periodos</option>
          {[1, 2, 3, 4].map((p) => (
            <option key={p} value={p}>
              Periodo {p}
            </option>
          ))}
        </select>
      </div>

      {listo && (
        <p className="mensaje" role="status">
          Listo: «{listo.titulo}» quedó de tarea en el grupo {listo.grupo.nombre}.{' '}
          <button type="button" className="boton boton--texto" onClick={() => navegar(`/docente/grupos/${encodeURIComponent(listo.grupo.id)}/tareas`)}>
            Ver las tareas del grupo
          </button>
        </p>
      )}

      <p className="meta" role="status">
        {filtrados.length} {filtrados.length === 1 ? 'juego 3D' : 'juegos 3D'}
      </p>

      {filtrados.length === 0 ? (
        <div>
          <p className="meta">No hay juegos 3D con esos filtros.</p>
          <button type="button" className="boton boton--secundario" onClick={() => cambiar({ materia: '', grado: '', periodo: '' })}>
            Ver todos
          </button>
        </div>
      ) : (
        <ul className="sala-rejilla-3 tareas3d__lista" aria-label="Juegos 3D para dejar de tarea">
          {filtrados.slice(0, visibles).map((j) => {
            const mat = claveMateriaToken(j.materia);
            return (
              <li key={j.id}>
                <article className="sala-tarjeta" data-materia={mat}>
                  <div className="sala-tarjeta__zona-toque sala-tarjeta__zona-toque--estatica">
                    <span className="sala-tarjeta__portada" data-materia={mat} aria-hidden="true">
                      <Icono nombre="juegos" tam={48} />
                    </span>
                    <div className="sala-tarjeta__info">
                      <div className="sala-tarjeta__etiquetas">
                        <EtiquetaMateria materia={mat} texto={j.materia} />
                        <span className="sala-badge sala-badge--grado">{nombreGrado(j.grado)}</span>
                      </div>
                      <h4 className="sala-tarjeta__titulo">{j.titulo}</h4>
                      {j.descripcion && <p className="meta tareas3d__desc">{corta(j.descripcion)}</p>}
                    </div>
                  </div>
                  <div className="sala-tarjeta__acciones">
                    <button type="button" className="boton boton--primario sala-tarjeta__btn-principal" onClick={() => setElegido(j)}>
                      <Icono nombre="mochila" tam={20} />
                      Dejar de tarea
                    </button>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}

      {filtrados.length > visibles && (
        <button type="button" className="boton boton--secundario" onClick={() => setVisibles((n) => n + PAGINA)}>
          Ver más juegos
        </button>
      )}

      {elegido && (
        <HojaDejar3D
          juego={elegido}
          grupos={grupos}
          grupoInicial={grupoId || grupos[0]?.id || ''}
          alCerrar={() => setElegido(null)}
          alListo={(g) => {
            setListo({ titulo: elegido.titulo, grupo: g });
            setElegido(null);
          }}
        />
      )}
    </div>
  );
}

function HojaDejar3D({
  juego,
  grupos,
  grupoInicial,
  alCerrar,
  alListo,
}: {
  juego: Juego3D;
  grupos: GrupoDoc[];
  grupoInicial: string;
  alCerrar: () => void;
  alListo: (g: GrupoDoc) => void;
}) {
  const [grupoId, setGrupoId] = useState(grupoInicial);
  const [hasta, setHasta] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [valores, setValores] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      juego.parametros.map((p) => [p.clave, String(p.valorPorDefecto ?? (p.tipo === 'numero' ? p.min : p.opciones[0].valor))]),
    ),
  );
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [estado, setEstado] = useState<{ enviando?: boolean; error?: string; sinBase?: boolean; sinGrupo?: string; fecha?: string }>({});
  const primero = useRef<HTMLButtonElement>(null);
  const hoy = hoyCo();

  useEffect(() => {
    primero.current?.focus();
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && alCerrar();
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [alCerrar]);

  const sumarDias = (n: number) => {
    const [a, m, d] = hoy.split('-').map(Number);
    return new Date(Date.UTC(a, m - 1, d + n)).toISOString().slice(0, 10);
  };
  const rapidas = [
    { etiqueta: 'Mañana', fecha: sumarDias(1) },
    { etiqueta: 'En una semana', fecha: sumarDias(7) },
  ];

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    const grupo = grupos.find((g) => g.id === grupoId);
    if (!grupo) return setEstado({ sinGrupo: 'Primero cree un grupo en Grupo para poder dejar tareas.' });
    if (hasta && hasta < hoy) return setEstado({ fecha: 'La fecha de entrega ya pasó.' });
    const { errores: malos, parametros } = validarParametros(juego.parametros, valores);
    setErrores(malos);
    if (Object.keys(malos).length) return setEstado({});
    setEstado({ enviando: true });
    try {
      const nota = mensaje.trim();
      await asignarTarea3d(
        grupo.id,
        juego.titulo,
        {
          juegoId: juego.id,
          ...(Object.keys(parametros).length ? { parametros } : {}),
          ...(nota ? { mensaje: nota } : {}),
        },
        hasta || null,
      );
      alListo(grupo);
    } catch (err) {
      // Si la función de la base no existe todavía, no se guarda nada ni se finge éxito.
      if (faltaMigracion(err)) setEstado({ sinBase: true });
      else setEstado({ error: textoAccion(err) });
    }
  };

  return (
    <div className="hoja-fondo" onClick={(e) => e.target === e.currentTarget && alCerrar()}>
      <form className="hoja sala-hoja" role="dialog" aria-modal="true" aria-labelledby="tarea3d-titulo" onSubmit={enviar} noValidate>
        <div className="sala-hoja__cabeza">
          <div className="sala-hoja__meta">
            <h2 id="tarea3d-titulo" className="h3">
              Dejar de tarea: {juego.titulo}
            </h2>
            <p className="meta">
              {juego.materia} · {nombreGrado(juego.grado)}
              {juego.periodo ? ` · Periodo ${juego.periodo}` : ''}
            </p>
          </div>
        </div>

        {grupos.length === 0 ? (
          <p className="mensaje mensaje--error" role="alert">
            Primero cree un grupo en Grupo para poder dejar tareas.
          </p>
        ) : (
          <>
            {grupos.length > 1 ? (
              <div className="campo">
                <label htmlFor="tarea3d-grupo">Grupo</label>
                <select id="tarea3d-grupo" value={grupoId} onChange={(e) => setGrupoId(e.target.value)}>
                  {grupos.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.nombre}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <p className="meta">Grupo {grupos[0].nombre}</p>
            )}

            <div className="campo">
              <label htmlFor="tarea3d-hasta">Fecha de entrega</label>
              <input id="tarea3d-hasta" type="date" value={hasta} min={hoy} onChange={(e) => setHasta(e.target.value)} aria-invalid={estado.fecha ? true : undefined} />
              <div className="tarea-rapidas" role="group" aria-label="Fechas rápidas de entrega">
                {rapidas.map((r) => (
                  <button key={r.etiqueta} type="button" className="tarea-chip" aria-pressed={hasta === r.fecha} onClick={() => setHasta(hasta === r.fecha ? '' : r.fecha)}>
                    {r.etiqueta}
                  </button>
                ))}
              </div>
              {estado.fecha && <p className="mensaje mensaje--error">{estado.fecha}</p>}
            </div>

            {juego.parametros.map((p) => (
              <div className="campo" key={p.clave}>
                <label htmlFor={`tarea3d-p-${p.clave}`}>
                  {p.etiqueta}
                  {p.tipo === 'numero' ? ` (${p.min} a ${p.max})` : ''}
                </label>
                {p.tipo === 'numero' ? (
                  <input
                    id={`tarea3d-p-${p.clave}`}
                    type="number"
                    inputMode="numeric"
                    min={p.min}
                    max={p.max}
                    step={1}
                    value={valores[p.clave]}
                    onChange={(e) => setValores({ ...valores, [p.clave]: e.target.value })}
                    aria-invalid={errores[p.clave] ? true : undefined}
                    aria-describedby={errores[p.clave] ? `tarea3d-p-${p.clave}-error` : undefined}
                  />
                ) : (
                  <select
                    id={`tarea3d-p-${p.clave}`}
                    value={valores[p.clave]}
                    onChange={(e) => setValores({ ...valores, [p.clave]: e.target.value })}
                    aria-invalid={errores[p.clave] ? true : undefined}
                  >
                    {p.opciones.map((o) => (
                      <option key={o.valor} value={o.valor}>
                        {o.etiqueta}
                      </option>
                    ))}
                  </select>
                )}
                {errores[p.clave] && (
                  <p id={`tarea3d-p-${p.clave}-error`} className="mensaje mensaje--error">
                    {errores[p.clave]}
                  </p>
                )}
              </div>
            ))}

            <div className="campo">
              <label htmlFor="tarea3d-mensaje">Mensaje para los niños (si quiere)</label>
              <input id="tarea3d-mensaje" type="text" maxLength={120} value={mensaje} onChange={(e) => setMensaje(e.target.value)} placeholder="Ej.: ¡Con calma, tú puedes!" />
              <p className="meta">{mensaje.length} de 120</p>
            </div>
          </>
        )}

        {estado.sinGrupo && <p className="mensaje mensaje--error" role="alert">{estado.sinGrupo}</p>}
        {estado.sinBase && (
          <p className="mensaje" role="alert">
            Las tareas con juegos 3D todavía no están activas en esta base de datos, así que no se guardó nada. Pida a quien administra la plataforma que las active.
          </p>
        )}
        {estado.error && <p className="mensaje mensaje--error" role="alert">{estado.error}</p>}

        <div className="acciones">
          {grupos.length > 0 && (
            <button type="submit" ref={primero} className="boton boton--primario" disabled={estado.enviando}>
              {estado.enviando ? 'Dejando la tarea…' : 'Dejar la tarea'}
            </button>
          )}
          <button type="button" ref={grupos.length === 0 ? primero : undefined} className="boton boton--texto" onClick={alCerrar}>
            Cerrar
          </button>
        </div>
      </form>
    </div>
  );
}
