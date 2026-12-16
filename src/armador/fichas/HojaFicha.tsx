// Hoja imprimible de una ficha en formato carta (215,9 mm × 279,4 mm).
// Se usa idéntica en la vista previa en vivo y en la impresión (@media print).
import { NOMBRE } from '../../marca';
import { guiasDeCaracter } from './trazos';
import type {
  FichaColorear,
  FichaContarEscribir,
  FichaDibujarGuia,
  FichaGenerada,
  FichaSilabaInicial,
  FichaSumasRestas,
  FichaTrazarLetras,
  FichaTrazarNumeros,
  FichaVocabularioIngles,
} from './tipos';

const BASE = import.meta.env.BASE_URL;

function urlDibujo(ruta: string): string {
  if (/^(?:\/|https?:|data:)/.test(ruta)) return ruta;
  return `${BASE}${ruta}`;
}

/** Un glifo en letra Andika punteada (o modelo con flechas de dirección de escritura). */
function GlifoTrazo({
  texto,
  modelo = false,
  tam = 54,
}: {
  texto: string;
  modelo?: boolean;
  tam?: number;
}) {
  const ancho = texto.length > 1 ? 106 : 64;
  const guias = modelo && texto.length === 1 ? guiasDeCaracter(texto) : [];
  return (
    <svg
      className="ficha-glifo"
      viewBox={`0 0 ${ancho} 100`}
      style={{ width: `${(ancho / 100) * tam}px`, height: `${tam}px` }}
      aria-hidden="true"
    >
      {/* Renglón de caligrafía: superior, media punteada y base */}
      <line x1="0" y1="16" x2={ancho} y2="16" stroke="#bbb" strokeWidth="1" />
      <line x1="0" y1="44" x2={ancho} y2="44" stroke="#bbb" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="0" y1="82" x2={ancho} y2="82" stroke="#666" strokeWidth="1.2" />
      <text
        x={ancho / 2}
        y="78"
        textAnchor="middle"
        fontFamily="'Andika', sans-serif"
        fontSize={texto.length > 1 ? '60' : '72'}
        fontWeight="700"
        fill={modelo ? '#e5e5e5' : 'none'}
        stroke={modelo ? '#111' : '#444'}
        strokeWidth={modelo ? '1.6' : '1.4'}
        strokeDasharray={modelo ? undefined : '2.8 2.8'}
      >
        {texto}
      </text>
      {guias.map((g) => {
        const gx = (g.x / 100) * ancho;
        const gy = g.y;
        const rad = (g.angulo * Math.PI) / 180;
        const x2 = gx + Math.cos(rad) * 14;
        const y2 = gy + Math.sin(rad) * 14;
        const p1x = x2 - Math.cos(rad - 0.55) * 5;
        const p1y = y2 - Math.sin(rad - 0.55) * 5;
        const p2x = x2 - Math.cos(rad + 0.55) * 5;
        const p2y = y2 - Math.sin(rad + 0.55) * 5;
        return (
          <g key={g.orden}>
            <line x1={gx} y1={gy} x2={x2} y2={y2} stroke="#000" strokeWidth="1.8" strokeLinecap="round" />
            <polyline points={`${p1x},${p1y} ${x2},${y2} ${p2x},${p2y}`} fill="none" stroke="#000" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={gx} cy={gy} r="6.2" fill="#000" />
            <text x={gx} y={gy + 2.6} textAnchor="middle" fontFamily="'Outfit', sans-serif" fontSize="8" fontWeight="700" fill="#fff">
              {g.orden}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Palabra completa en letra Andika punteada para repasar (vocabulario en inglés). */
function PalabraPunteada({ texto, solida = false }: { texto: string; solida?: boolean }) {
  const ancho = Math.max(150, texto.length * 24 + 24);
  return (
    <svg className="ficha-palabra-svg" viewBox={`0 0 ${ancho} 56`} aria-label={texto}>
      <line x1="0" y1="10" x2={ancho} y2="10" stroke="#ccc" strokeWidth="0.9" />
      <line x1="0" y1="26" x2={ancho} y2="26" stroke="#ccc" strokeWidth="0.9" strokeDasharray="3 3" />
      <line x1="0" y1="45" x2={ancho} y2="45" stroke="#555" strokeWidth="1.1" />
      <text
        x="8"
        y="42"
        fontFamily="'Andika', sans-serif"
        fontSize="34"
        fontWeight="700"
        fill={solida ? '#111' : 'none'}
        stroke={solida ? 'none' : '#333'}
        strokeWidth="1.15"
        strokeDasharray={solida ? undefined : '2.2 2.2'}
      >
        {texto}
      </text>
    </svg>
  );
}

function CuerpoTrazarNumeros({ ficha }: { ficha: FichaTrazarNumeros }) {
  return (
    <div className="ficha-trazos">
      {ficha.filas.map((fila) => (
        <div key={fila.valor} className="ficha-trazo-fila">
          {ficha.conDibujos && (
            <div className="ficha-trazo-apoyo">
              {fila.dibujoRuta ? (
                <img src={urlDibujo(fila.dibujoRuta)} alt={fila.dibujoAlt ?? ''} loading="lazy" decoding="async" />
              ) : null}
              <div className="ficha-trazo-puntos" aria-label={`${fila.cantidadVisual} puntos`}>
                {Array.from({ length: Math.min(fila.cantidadVisual, 10) }, (_, i) => (
                  <span key={i} className="ficha-puntico" />
                ))}
              </div>
            </div>
          )}
          <div className="ficha-trazo-linea">
            <GlifoTrazo texto={fila.valor} modelo />
            {Array.from({ length: ficha.repeticiones }, (_, idx) => (
              <GlifoTrazo key={idx} texto={fila.valor} />
            ))}
            {ficha.renglonLibre && <div className="ficha-renglon-libre" aria-hidden="true" />}
          </div>
        </div>
      ))}
    </div>
  );
}

function CuerpoContarEscribir({ ficha }: { ficha: FichaContarEscribir }) {
  const cols = ficha.items.length <= 4 ? 2 : 2;
  return (
    <div className="ficha-contar-rejilla" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {ficha.items.map((it, idx) => (
        <div key={idx} className="ficha-contar-caja">
          <div className="ficha-contar-dibujos" data-muchos={it.cantidad > 6 ? 'si' : 'no'}>
            {Array.from({ length: it.cantidad }, (_, k) =>
              ficha.conDibujos && it.dibujoRuta ? (
                <img
                  key={k}
                  src={urlDibujo(it.dibujoRuta)}
                  alt={k === 0 ? it.dibujoNombre : ''}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <span key={k} className="ficha-ficha-geo" aria-hidden="true" />
              ),
            )}
          </div>
          <div className="ficha-contar-respuesta">
            <span className="ficha-casilla-num">
              {ficha.conRespuestas ? it.cantidad : ''}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function CuerpoSumasRestas({ ficha }: { ficha: FichaSumasRestas }) {
  if (ficha.conDibujos) {
    return (
      <div className="ficha-ops-dibujos">
        {ficha.items.map((it, idx) => (
          <div key={idx} className="ficha-op-dibujo">
            <div className="ficha-op-dibujo__visual">
              <div className="ficha-op-grupo">
                {Array.from({ length: it.a }, (_, k) => (
                  <span
                    key={k}
                    className={`ficha-op-icono${it.signo === '-' && k >= it.a - it.b ? ' ficha-op-icono--tachado' : ''}`}
                  >
                    {it.dibujoRuta ? (
                      <img src={urlDibujo(it.dibujoRuta)} alt="" loading="lazy" decoding="async" />
                    ) : (
                      <span className="ficha-ficha-geo" />
                    )}
                  </span>
                ))}
              </div>
              {it.signo === '+' && (
                <>
                  <span className="ficha-op-signo">+</span>
                  <div className="ficha-op-grupo">
                    {Array.from({ length: it.b }, (_, k) => (
                      <span key={k} className="ficha-op-icono">
                        {it.dibujoRuta ? (
                          <img src={urlDibujo(it.dibujoRuta)} alt="" loading="lazy" decoding="async" />
                        ) : (
                          <span className="ficha-ficha-geo" />
                        )}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
            <div className="ficha-op-dibujo__cuenta">
              <span>{it.a}</span>
              <span>{it.signo}</span>
              <span>{it.b}</span>
              <span>=</span>
              <span className="ficha-casilla-num ficha-casilla-num--chica">
                {ficha.conRespuestas ? it.resultado : ''}
              </span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (ficha.formato === 'columna') {
    const cols = ficha.items.length <= 8 ? 2 : 4;
    return (
      <div className="ficha-ops-columna" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {ficha.items.map((it, idx) => (
          <div key={idx} className="ficha-op-col">
            <span className="ficha-op-col__n">{idx + 1}.</span>
            <div className="ficha-op-col__cuenta">
              <span className="ficha-op-col__fila">{it.a}</span>
              <span className="ficha-op-col__fila ficha-op-col__segunda">
                <span>{it.signo}</span>
                <span>{it.b}</span>
              </span>
              <span className="ficha-op-col__resultado">
                {ficha.conRespuestas ? it.resultado : '\u00A0'}
              </span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="ficha-ops-horizontal">
      {ficha.items.map((it, idx) => (
        <div key={idx} className="ficha-op-horiz">
          <span className="ficha-op-horiz__num">{idx + 1}.</span>
          <span className="ficha-op-horiz__expr">
            {it.a} {it.signo} {it.b} =
          </span>
          <span className="ficha-casilla-num ficha-casilla-num--chica">
            {ficha.conRespuestas ? it.resultado : ''}
          </span>
        </div>
      ))}
    </div>
  );
}

function CuerpoTrazarLetras({ ficha }: { ficha: FichaTrazarLetras }) {
  return (
    <div className="ficha-trazos">
      {ficha.filas.map((fila) => (
        <div key={`${fila.mayuscula}${fila.minuscula}`} className="ficha-trazo-fila">
          {ficha.conDibujos && (
            <div className="ficha-trazo-apoyo ficha-trazo-apoyo--letra">
              {fila.dibujoRuta ? (
                <img src={urlDibujo(fila.dibujoRuta)} alt={fila.palabraApoyo ?? ''} loading="lazy" decoding="async" />
              ) : (
                <span className="ficha-letra-muestra">{fila.minuscula}</span>
              )}
              {fila.palabraApoyo && <span className="ficha-trazo-palabra">{fila.palabraApoyo}</span>}
            </div>
          )}
          <div className="ficha-trazo-linea">
            {!ficha.soloMinuscula && <GlifoTrazo texto={fila.mayuscula} modelo />}
            <GlifoTrazo texto={fila.minuscula} modelo />
            {!ficha.soloMinuscula && <GlifoTrazo texto={fila.mayuscula} />}
            <GlifoTrazo texto={fila.minuscula} />
            <GlifoTrazo texto={fila.minuscula} />
            {ficha.renglonLibre && <div className="ficha-renglon-libre" aria-hidden="true" />}
          </div>
        </div>
      ))}
    </div>
  );
}

function CuerpoSilabaInicial({ ficha }: { ficha: FichaSilabaInicial }) {
  const n = ficha.pares.length;
  return (
    <div className="ficha-unir">
      <div className="ficha-unir__col">
        {ficha.pares.map((par) => (
          <div key={par.id} className="ficha-unir__izq">
            <img src={urlDibujo(par.dibujoRuta)} alt={par.palabra} loading="lazy" decoding="async" />
            {ficha.conCompletar && (
              <span className="ficha-unir__completar">
                <span className="ficha-raya-corta">{ficha.conRespuestas ? par.silaba : ''}</span>
                {par.restoPalabra}
              </span>
            )}
            <span className="ficha-punto-union" aria-hidden="true" />
          </div>
        ))}
      </div>
      <div className="ficha-unir__centro" aria-hidden="true">
        {ficha.conRespuestas && n > 0 && (
          <svg className="ficha-unir__lineas" viewBox={`0 0 100 ${n * 100}`} preserveAspectRatio="none">
            {ficha.pares.map((par, i) => {
              const j = ficha.silabasOrdenadas.findIndex((s) => s.id === par.id);
              if (j < 0) return null;
              return (
                <line
                  key={par.id}
                  x1="2"
                  y1={i * 100 + 50}
                  x2="98"
                  y2={j * 100 + 50}
                  stroke="#111"
                  strokeWidth="2.5"
                />
              );
            })}
          </svg>
        )}
      </div>
      <div className="ficha-unir__col">
        {ficha.silabasOrdenadas.map((s) => (
          <div key={s.id} className="ficha-unir__der">
            <span className="ficha-punto-union" aria-hidden="true" />
            <span className="ficha-silaba-caja">{s.silaba}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CuerpoVocabularioIngles({ ficha }: { ficha: FichaVocabularioIngles }) {
  if (ficha.items.length === 0) {
    return (
      <p className="ficha-vacio-nota">
        Este tema todavía no tiene palabras en el paquete de la cartilla; elija otro tema de inglés para armar la ficha.
      </p>
    );
  }

  if (ficha.modo === 'trazar') {
    return (
      <div className="ficha-ingles-trazar">
        {ficha.items.map((it) => (
          <div key={it.id} className="ficha-ingles-fila">
            <div className="ficha-ingles-dibujo">
              {it.dibujoRuta ? (
                <img
                  src={urlDibujo(it.dibujoRuta)}
                  alt={it.es || it.en}
                  className={it.esDibujoNegro ? '' : 'ficha-img-bn'}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <span className="ficha-ingles-sin-dibujo">{it.es || it.en}</span>
              )}
            </div>
            <div className="ficha-ingles-escritura">
              <PalabraPunteada texto={it.en} solida={ficha.conRespuestas} />
              {ficha.renglonLibre && <div className="ficha-renglon-palabra" aria-hidden="true" />}
            </div>
          </div>
        ))}
      </div>
    );
  }

  const n = ficha.items.length;
  const derecha = ficha.ordenDerecha
    .map((id) => ficha.items.find((x) => x.id === id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div className="ficha-unir ficha-unir--ingles">
      <div className="ficha-unir__col">
        {ficha.items.map((it) => (
          <div key={it.id} className="ficha-unir__izq">
            {it.dibujoRuta ? (
              <img
                src={urlDibujo(it.dibujoRuta)}
                alt={it.es || it.en}
                className={it.esDibujoNegro ? '' : 'ficha-img-bn'}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <span className="ficha-ingles-sin-dibujo">{it.es || it.en}</span>
            )}
            <span className="ficha-punto-union" aria-hidden="true" />
          </div>
        ))}
      </div>
      <div className="ficha-unir__centro" aria-hidden="true">
        {ficha.conRespuestas && n > 0 && (
          <svg className="ficha-unir__lineas" viewBox={`0 0 100 ${n * 100}`} preserveAspectRatio="none">
            {ficha.items.map((it, i) => {
              const j = derecha.findIndex((d) => d.id === it.id);
              if (j < 0) return null;
              return (
                <line
                  key={it.id}
                  x1="2"
                  y1={i * 100 + 50}
                  x2="98"
                  y2={j * 100 + 50}
                  stroke="#111"
                  strokeWidth="2.5"
                />
              );
            })}
          </svg>
        )}
      </div>
      <div className="ficha-unir__col">
        {derecha.map((it) => (
          <div key={it.id} className="ficha-unir__der ficha-unir__der--ingles">
            <span className="ficha-punto-union" aria-hidden="true" />
            {ficha.modo === 'trazar-unir' ? (
              <PalabraPunteada texto={it.en} solida={ficha.conRespuestas} />
            ) : (
              <span className="ficha-palabra-solida">{it.en}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function CuadriculaSvg({
  tam,
  segmentos,
  espejo = false,
  mostrarEspejo = false,
}: {
  tam: number;
  segmentos: [number, number, number, number][];
  espejo?: boolean;
  mostrarEspejo?: boolean;
}) {
  const paso = 100 / tam;
  return (
    <svg className="ficha-cuadricula-svg" viewBox="0 0 100 100" aria-hidden="true">
      {Array.from({ length: tam + 1 }, (_, i) => {
        const pos = i * paso;
        return (
          <g key={i}>
            <line x1={pos} y1="0" x2={pos} y2="100" stroke="#bbb" strokeWidth="0.6" />
            <line x1="0" y1={pos} x2="100" y2={pos} stroke="#bbb" strokeWidth="0.6" />
          </g>
        );
      })}
      <rect x="0" y="0" width="100" height="100" fill="none" stroke="#222" strokeWidth="1.2" />
      {espejo && (
        <line x1="50" y1="0" x2="50" y2="100" stroke="#111" strokeWidth="1.5" strokeDasharray="3 2.5" />
      )}
      {segmentos.map(([x1, y1, x2, y2], idx) => (
        <line
          key={idx}
          x1={x1 * paso}
          y1={y1 * paso}
          x2={x2 * paso}
          y2={y2 * paso}
          stroke="#111"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      ))}
      {espejo &&
        mostrarEspejo &&
        segmentos.map(([x1, y1, x2, y2], idx) => (
          <line
            key={`m-${idx}`}
            x1={(tam - x1) * paso}
            y1={y1 * paso}
            x2={(tam - x2) * paso}
            y2={y2 * paso}
            stroke="#555"
            strokeWidth="2.2"
            strokeDasharray="3 2"
            strokeLinecap="round"
          />
        ))}
    </svg>
  );
}

function CuerpoDibujarGuia({ ficha }: { ficha: FichaDibujarGuia }) {
  if (ficha.modo === 'puntos') {
    const pts = ficha.puntos;
    return (
      <div className="ficha-guia-unica">
        <svg className="ficha-puntos-svg" viewBox="0 0 100 100" role="img" aria-label={`Unir puntos: ${ficha.nombreFigura}`}>
          <rect x="1" y="1" width="98" height="98" rx="3" fill="none" stroke="#888" strokeWidth="0.7" />
          {ficha.conRespuestas && pts.length > 1 && (
            <polygon
              points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
              fill="none"
              stroke="#111"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          )}
          {pts.map((p) => (
            <g key={p.n}>
              <circle cx={p.x} cy={p.y} r="1.9" fill="#000" />
              <text
                x={p.x + 2.8}
                y={p.y - 2}
                fontFamily="'Andika', sans-serif"
                fontSize="5.2"
                fontWeight="700"
                fill="#111"
              >
                {p.n}
              </text>
            </g>
          ))}
        </svg>
        {ficha.renglonLibre && (
          <div className="ficha-pie-linea">
            <span>¿Qué figura descubriste?</span>
            <span className="ficha-linea-escritura">{ficha.conRespuestas ? ficha.nombreFigura : ''}</span>
          </div>
        )}
      </div>
    );
  }

  if (ficha.modo === 'simetria') {
    return (
      <div className="ficha-guia-unica">
        <CuadriculaSvg tam={ficha.tamCuadricula} segmentos={ficha.segmentos} espejo mostrarEspejo={ficha.conRespuestas} />
        {ficha.renglonLibre && (
          <div className="ficha-pie-linea">
            <span>Nombre de tu dibujo:</span>
            <span className="ficha-linea-escritura">{ficha.conRespuestas ? ficha.nombreFigura : ''}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="ficha-guia-par">
      <div className="ficha-guia-lado">
        <p className="ficha-guia-rotulo">Modelo</p>
        <CuadriculaSvg tam={ficha.tamCuadricula} segmentos={ficha.segmentos} />
      </div>
      <div className="ficha-guia-lado">
        <p className="ficha-guia-rotulo">Tu dibujo</p>
        <CuadriculaSvg tam={ficha.tamCuadricula} segmentos={ficha.conRespuestas ? ficha.segmentos : []} />
      </div>
    </div>
  );
}

function CuerpoColorear({ ficha }: { ficha: FichaColorear }) {
  if (ficha.modo === 'lamina' && ficha.lamina) {
    return (
      <div className="ficha-colorear-lamina">
        <img
          src={urlDibujo(ficha.lamina.ruta)}
          alt={ficha.lamina.titulo}
          loading="lazy"
          decoding="async"
        />
        {ficha.renglonLibre && (
          <div className="ficha-pie-linea">
            <span>Lo que más me gustó de este paisaje:</span>
            <span className="ficha-linea-escritura" />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="ficha-colorear-objetos" data-cuantos={ficha.objetos.length}>
      {ficha.objetos.map((obj) => (
        <figure key={obj.id} className="ficha-colorear-obj">
          <img src={urlDibujo(obj.ruta)} alt={obj.es} loading="lazy" decoding="async" />
          <figcaption>{obj.es}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function HojaFicha({
  ficha,
  apodoNino,
}: {
  ficha: FichaGenerada;
  apodoNino?: string;
}) {
  return (
    <section
      className={`ficha-hoja${ficha.ahorrarTinta ? ' ficha-hoja--tinta' : ''}`}
      aria-label={`Ficha: ${ficha.titulo}`}
    >
      <header className="ficha-hoja__cab">
        <div className="ficha-hoja__cab-izq">
          <img
            className="ficha-hoja__personaje"
            src={urlDibujo(ficha.personajeRuta)}
            alt=""
            width="42"
            height="42"
            loading="lazy"
            decoding="async"
          />
          <div>
            <p className="ficha-hoja__marca">
              {NOMBRE} · {ficha.materia} · {ficha.gradoNombre}
            </p>
            <h2 className="ficha-hoja__titulo">{ficha.titulo}</h2>
          </div>
        </div>
        {ficha.conRespuestas && (
          <span className="ficha-hoja__clave-sello">Hoja de respuestas · Docente</span>
        )}
      </header>

      <div className="ficha-hoja__datos">
        <div className="ficha-hoja__campo ficha-hoja__campo--nombre">
          <span>Nombre:</span>
          <span className="ficha-hoja__raya">{apodoNino ?? ''}</span>
        </div>
        <div className="ficha-hoja__campo ficha-hoja__campo--fecha">
          <span>Fecha:</span>
          <span className="ficha-hoja__raya" />
        </div>
      </div>

      <p className="ficha-hoja__consigna">{ficha.consigna}</p>

      <div className="ficha-hoja__cuerpo">
        {ficha.tipo === 'trazar-numeros' && <CuerpoTrazarNumeros ficha={ficha} />}
        {ficha.tipo === 'contar-escribir' && <CuerpoContarEscribir ficha={ficha} />}
        {ficha.tipo === 'sumas-restas' && <CuerpoSumasRestas ficha={ficha} />}
        {ficha.tipo === 'trazar-letras' && <CuerpoTrazarLetras ficha={ficha} />}
        {ficha.tipo === 'silaba-inicial' && <CuerpoSilabaInicial ficha={ficha} />}
        {ficha.tipo === 'vocabulario-ingles' && <CuerpoVocabularioIngles ficha={ficha} />}
        {ficha.tipo === 'dibujar-guia' && <CuerpoDibujarGuia ficha={ficha} />}
        {ficha.tipo === 'colorear' && <CuerpoColorear ficha={ficha} />}
      </div>

      <footer className="ficha-hoja__pie">
        <span>{NOMBRE}</span>
        <span>Tema: {ficha.tituloTema}</span>
      </footer>
    </section>
  );
}
