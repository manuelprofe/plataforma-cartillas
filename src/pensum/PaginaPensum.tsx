// Pensum del año en la Biblioteca: por materia y grado, los periodos con sus unidades, temas, DBA
// con su texto, desempeños, juegos y material para imprimir. Se lee, se imprime y lleva al armador.
import { useState } from 'react';
import { Boton, Enlace, MATERIAS_INFO, claveMateria } from '../adultos/base';
import { Icono, type NombreIcono } from '../adultos/Icono';
import { FirmaHoja } from '../marca/FirmaHoja';
import { Cargado, useCarga, useTitulo } from '../adultos/comun';
import { cartillaMateriales } from '../materiales/datos';
import { cargarCatalogo, cargarPensum, elegirPensum, nombreCartilla, nombreUnidad, porPeriodo, usePensumElegido, type EntradaCatalogo, type Pensum, type Unidad } from './datos';
import { ElegirPensum } from './ElegirPensum';
import './pensum.css';

export function PaginaPensum() {
  useTitulo('Pensum del año');
  const cartilla = usePensumElegido(cartillaMateriales());
  const carga = useCarga(() => Promise.all([cargarCatalogo(), cargarPensum(cartilla)]), `pensum-${cartilla}`);
  return (
    <div className="pensum">
      <Cargado carga={carga}>
        {([catalogo, p]) => <Pantallas catalogo={catalogo} p={p} cartilla={cartilla} />}
      </Cargado>
    </div>
  );
}

/** Regla de Manuel: toda oración o frase empieza en mayúscula, también la que viene de los datos. */
const mayus = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

const COLOR_PERIODO = ['#e0457b', '#12a594', '#c98f00', '#7c4dd6'];

/** Dos pantallas como en los bocetos 4 y 5: las unidades del periodo y, al tocar una, su tema con cuatro tarjetas. */
function Pantallas({ catalogo, p, cartilla }: { catalogo: EntradaCatalogo[]; p: Pensum; cartilla: string }) {
  const [periodo, setPeriodo] = useState(1);
  const [abierta, setAbierta] = useState<string | null>(null);
  const unidad = p.unidades.find((u) => u.id === abierta);
  return (
    <>
      <div className="no-imprimir">
        {unidad ? (
          <Tema p={p} u={unidad} cartilla={cartilla} volver={() => setAbierta(null)} />
        ) : (
          <Unidades catalogo={catalogo} p={p} cartilla={cartilla} periodo={periodo} setPeriodo={setPeriodo} abrir={setAbierta} />
        )}
      </div>
      <Documento p={p} />
    </>
  );
}

function Unidades({ catalogo, p, cartilla, periodo, setPeriodo, abrir }: { catalogo: EntradaCatalogo[]; p: Pensum; cartilla: string; periodo: number; setPeriodo: (n: number) => void; abrir: (id: string) => void }) {
  const grupos = porPeriodo(p);
  const actual = grupos.find((g) => g.numero === periodo) ?? grupos[0];
  const clave = claveMateria(p.materia);
  const icono: NombreIcono = clave ? MATERIAS_INFO[clave].icono : 'materiales';
  return (
    <section className="pensum__pantalla">
      <Enlace ruta="/docente/biblioteca" className="boton boton--texto pensum__volver">
        <Icono nombre="volver" />
        Biblioteca
      </Enlace>
      <h1 className="pensum__titulo">Pensum del año</h1>
      <ElegirPensum catalogo={catalogo} valor={cartilla} elegir={elegirPensum} compacto />
      <div className="pensum__periodos" role="group" aria-label="Periodo">
        {grupos.map((g) => (
          <button
            key={g.numero}
            type="button"
            className="pensum__periodo-btn"
            style={{ ['--color' as string]: COLOR_PERIODO[(g.numero - 1) % 4] }}
            aria-pressed={actual?.numero === g.numero}
            aria-label={`Periodo ${g.numero}${g.titulo ? `: ${g.titulo}` : ''}`}
            onClick={() => setPeriodo(g.numero)}
          >
            {g.numero}
          </button>
        ))}
      </div>
      {actual?.titulo && <p className="pensum__subtitulo">Periodo {actual.numero} · {actual.titulo}</p>}
      <ul className="pensum__lista">
        {actual?.unidades.map((u) => (
          <li key={u.id}>
            <button type="button" className="pensum__tarjeta" onClick={() => abrir(u.id)}>
              <span className="pensum__disco"><Icono nombre={icono} tam={44} /></span>
              <span className="pensum__nombre">{u.titulo}</span>
              <Icono nombre="siguiente" tam={32} />
            </button>
          </li>
        ))}
      </ul>
      <div className="pensum__barra">
        <Boton variante="primario" icono="planear" ruta="/docente/planear/armar">Armar planeación</Boton>
        <Boton icono="imprimir" onClick={() => window.print()}>Imprimir</Boton>
      </div>
    </section>
  );
}

type Parte = 'aprenden' | 'metas' | 'juegos' | 'imprimir';

function Tema({ p, u, cartilla, volver }: { p: Pensum; u: Unidad; cartilla: string; volver: () => void }) {
  const [parte, setParte] = useState<Parte | null>(null);
  const dba = (id: string) => p.dba.find((d) => d.id === id)?.texto;
  const tarjetas: { id: Parte; icono: NombreIcono; titulo: string; detalle: string }[] = [
    { id: 'aprenden', icono: 'materiales', titulo: 'Qué aprenden', detalle: u.temas.length ? `${u.temas.length} temas` : 'El propósito' },
    { id: 'metas', icono: 'meta', titulo: 'Metas', detalle: 'DBA y desempeños' },
    { id: 'juegos', icono: 'juegos', titulo: 'Juegos 3D', detalle: 'Dejar de tarea' },
    { id: 'imprimir', icono: 'imprimir', titulo: 'Para imprimir', detalle: 'Fichas y hojas' },
  ];
  return (
    <section className="pensum__pantalla">
      <header className="pensum__cabeza-tema">
        <button type="button" className="pensum__atras" onClick={volver} aria-label="Volver a las unidades">
          <Icono nombre="volver" tam={26} />
        </button>
        <div>
          <p className="pensum__subtitulo">Periodo {u.periodo['4']} · {nombreCartilla(p)}</p>
          <h1 className="pensum__titulo">{u.titulo}</h1>
        </div>
      </header>
      <div className="pensum__cuatro">
        {tarjetas.map((t) => (
          <button key={t.id} type="button" className="pensum__tarjeta pensum__tarjeta--grande" aria-pressed={parte === t.id} onClick={() => setParte(parte === t.id ? null : t.id)}>
            <span className="pensum__disco pensum__disco--grande"><Icono nombre={t.icono} tam={60} /></span>
            <span className="pensum__nombre">{t.titulo}</span>
            <span className="pensum__detalle">{t.detalle}</span>
          </button>
        ))}
      </div>
      {parte && (
        <div className="pensum__detalle-caja" aria-live="polite">
          {parte === 'aprenden' && (
            <>
              {u.proposito && <p>{mayus(u.proposito)}</p>}
              {u.temas.length > 0 && <ul>{u.temas.map((t, i) => <li key={i}>{mayus(t)}</li>)}</ul>}
              {u.gramatica && <p>{mayus(u.gramatica)}</p>}
            </>
          )}
          {parte === 'metas' && (
            <>
              {u.dba.length > 0 && (
                <ul>
                  {u.dba.map((id) => (
                    <li key={id}>{esDba(id) ? `DBA ${id}. ` : `${id}. `}{dba(id) ?? ''}</li>
                  ))}
                </ul>
              )}
              <ul>{u.desempenos.map((d, i) => <li key={i}>{mayus(d.replace(/\.$/, ''))}.</li>)}</ul>
            </>
          )}
          {parte === 'juegos' && <p>{mayus(u.juegos || 'Este tema todavía no tiene juegos.')}</p>}
          {parte === 'imprimir' && <p>{mayus(u.analogo || 'Arme una ficha de este tema desde los materiales.')}</p>}
        </div>
      )}
      <Enlace ruta={`/docente/planear/tema/${encodeURIComponent(cartilla)}/${encodeURIComponent(u.id)}`} className="boton boton--primario boton--ancho pensum__principal">
        Abrir materiales del tema
      </Enlace>
    </section>
  );
}

const esDba = (id: string) => /^(T-|\d)/.test(id);

function Documento({ p }: { p: Pensum }) {
  const dba = (id: string) => p.dba.find((d) => d.id === id)?.texto;
  const sinDba = p.dba.length > 0 && p.dba.every((d) => !esDba(d.id));
  return (
    <article className="pensum__doc solo-imprimir">
      <header className="pensum__cabeza">
        <h2>{nombreCartilla(p)}</h2>
        {p.proposito && <p>{p.proposito}</p>}
        <p className="meta">
          {p.unidades.length} {p.unidades[0]?.eje ? 'periodos' : 'unidades'} en 4 periodos · {p.fuente}
        </p>
      </header>
      {porPeriodo(p).map((per) => (
        <section key={per.numero} className="pensum__periodo">
          <h3>
            Periodo {per.numero}
            {per.titulo ? ` · ${per.titulo}` : ''}
          </h3>
          {per.unidades.map((u) => (
            <UnidadVista key={u.id} u={u} dba={dba} cartilla={p.cartilla} />
          ))}
        </section>
      ))}
      <section className="pensum__periodo">
        <h3>{sinDba ? 'Referentes del MEN' : 'DBA del grado'}</h3>
        <ol className="pensum__dba">
          {p.dba.map((d) => (
            <li key={d.id}>
              <strong>{sinDba ? d.id : `DBA ${d.id}`}.</strong> {d.texto}
            </li>
          ))}
        </ol>
      </section>
      <FirmaHoja />
    </article>
  );
}

export function UnidadVista({
  u,
  dba,
  cartilla,
}: {
  u: Unidad;
  dba: (id: string) => string | undefined;
  cartilla?: string;
}) {
  return (
    <div className="pensum__unidad">
      <div className="pensum__unidad-cabeza">
        <div>
          <h4>{u.eje ? u.titulo : nombreUnidad(u)}</h4>
          {u.eje && <p className="meta">Eje: {u.eje}</p>}
        </div>
        {cartilla && (
          <div className="no-imprimir">
            <Boton
              variante="secundario"
              icono="materiales"
              ruta={`/docente/planear/tema/${encodeURIComponent(cartilla)}/${encodeURIComponent(u.id)}`}
            >
              Abrir materiales del tema
            </Boton>
          </div>
        )}
      </div>
      <dl>
        {u.proposito && (<><dt>Propósito</dt><dd>{u.proposito}</dd></>)}
        {u.lenguajes?.length ? (<><dt>Lenguajes</dt><dd>{u.lenguajes.join(', ')}</dd></>) : null}
        {u.competencias && (<><dt>Competencias</dt><dd>{u.competencias}</dd></>)}
        {u.meta && (<><dt>Meta</dt><dd>{u.meta}</dd></>)}
        {u.funciones?.length ? (<><dt>Qué hace con la lengua</dt><dd>{u.funciones.join('; ')}.</dd></>) : null}
        {u.temas.length > 0 && (<><dt>{u.eje ? 'Vocabulario' : 'Temas'}</dt><dd>{u.temas.join('; ')}</dd></>)}
        {u.gramatica && (<><dt>Frases en uso</dt><dd>{u.gramatica}</dd></>)}
        {u.dba.length > 0 && (
          <>
            <dt>{u.dba.every(esDba) ? 'DBA' : 'Referentes del MEN'}</dt>
            <dd>
              <ul>
                {u.dba.map((id) => (
                  <li key={id}>
                    <strong>{esDba(id) ? `DBA ${id}` : id}.</strong> {dba(id) ?? ''}
                  </li>
                ))}
              </ul>
            </dd>
          </>
        )}
        {u.pensamientos?.length ? (<><dt>Pensamiento</dt><dd>{u.pensamientos.join(', ')}</dd></>) : null}
        {u.factores?.length ? (<><dt>Estándares</dt><dd>{u.factores.map((f) => f.nombre).join(', ')}</dd></>) : null}
        <dt>Desempeños</dt>
        <dd>
          <ul>
            {u.desempenos.map((d, i) => (
              <li key={i}>{d.replace(/\.$/, '')}.</li>
            ))}
          </ul>
        </dd>
        {u.refuerzaMatematicas && (<><dt>Refuerza matemáticas</dt><dd>{u.refuerzaMatematicas}</dd></>)}
        {u.juegos && (<><dt>{u.lenguajes?.length ? 'En la plataforma' : 'Juegos'}</dt><dd>{u.juegos}</dd></>)}
        {u.analogo && (<><dt>Para imprimir y en el aula</dt><dd>{u.analogo}</dd></>)}
        {u.nota && (<><dt>Nota</dt><dd>{u.nota}</dd></>)}
      </dl>
    </div>
  );
}
