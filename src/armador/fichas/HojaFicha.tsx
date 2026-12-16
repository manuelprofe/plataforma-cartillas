// Hoja imprimible de una ficha en formato carta (1 por hoja vertical o 2 iguales por hoja horizontal).
// Se usa idéntica en la vista previa en vivo y en la impresión (@media print).
import { NOMBRE } from '../../marca';
import { FUENTE_ESCOLAR } from './fuentes';
import { guiasDeCaracter } from './trazos';
import type {
  EncabezadoInstitucional,
  FichaColorear,
  FichaColorearClave,
  FichaCompletarPalabra,
  FichaContarEscribir,
  FichaDibujarGuia,
  FichaGenerada,
  FichaRelacionar,
  FichaSecuenciaNumerica,
  FichaSilabaInicial,
  FichaSumasRestas,
  FichaTextoPunteado,
  FichaTrazarLetras,
  FichaTrazarNumeros,
  FichaUnirPuntos,
  FichaVocabularioIngles,
  FormaClave,
  HojasPorPagina,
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

function FormaClaveSvg({ forma }: { forma: FormaClave }) {
  return (
    <svg className="ficha-forma-svg" viewBox="0 0 40 40" aria-hidden="true">
      {forma === 'circulo' && <circle cx="20" cy="20" r="14" fill="none" stroke="#111" strokeWidth="2.4" />}
      {forma === 'cuadrado' && <rect x="7" y="7" width="26" height="26" fill="none" stroke="#111" strokeWidth="2.4" />}
      {forma === 'triangulo' && <polygon points="20,6 34,33 6,33" fill="none" stroke="#111" strokeWidth="2.4" strokeLinejoin="round" />}
      {forma === 'rombo' && <polygon points="20,5 34,20 20,35 6,20" fill="none" stroke="#111" strokeWidth="2.4" strokeLinejoin="round" />}
      {forma === 'hexagono' && <polygon points="12,7 28,7 35,20 28,33 12,33 5,20" fill="none" stroke="#111" strokeWidth="2.4" strokeLinejoin="round" />}
    </svg>
  );
}

function CuerpoRelacionar({ ficha }: { ficha: FichaRelacionar }) {
  const n = ficha.pares.length;
  const derecha = ficha.ordenDerecha
    .map((id) => ficha.pares.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const denso = n > 6;

  return (
    <div className={`ficha-unir ficha-unir--rel${denso ? ' ficha-unir--denso' : ''}`}>
      <div className="ficha-unir__col">
        {ficha.pares.map((par) => (
          <div key={par.id} className="ficha-unir__izq">
            {par.izqCantidad != null ? (
              <div className="ficha-rel-cantidad" aria-label={`${par.izqCantidad} elementos`}>
                {Array.from({ length: par.izqCantidad }, (_, k) =>
                  par.izqDibujoRuta ? (
                    <img key={k} src={urlDibujo(par.izqDibujoRuta)} alt="" loading="lazy" decoding="async" />
                  ) : (
                    <span key={k} className="ficha-rel-punto" />
                  ),
                )}
              </div>
            ) : par.izqDibujoRuta && !par.izqTexto ? (
              <img src={urlDibujo(par.izqDibujoRuta)} alt={par.derTexto} loading="lazy" decoding="async" />
            ) : (
              <div className="ficha-rel-caja">
                {par.izqDibujoRuta && (
                  <img className="ficha-rel-mini" src={urlDibujo(par.izqDibujoRuta)} alt="" loading="lazy" decoding="async" />
                )}
                <span>{par.izqTexto}</span>
              </div>
            )}
            <span className="ficha-punto-union" aria-hidden="true" />
          </div>
        ))}
      </div>
      <div className="ficha-unir__centro" aria-hidden="true">
        {ficha.conRespuestas && n > 0 && (
          <svg className="ficha-unir__lineas" viewBox={`0 0 100 ${n * 100}`} preserveAspectRatio="none">
            {ficha.pares.map((par, i) => {
              const j = derecha.findIndex((d) => d.id === par.id);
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
        {derecha.map((par) => (
          <div key={par.id} className="ficha-unir__der">
            <span className="ficha-punto-union" aria-hidden="true" />
            <span className={`ficha-rel-der${ficha.modo === 'palabra-definicion' ? ' ficha-rel-der--def' : ''}`}>
              {par.derTexto}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CuerpoSecuenciaNumerica({ ficha }: { ficha: FichaSecuenciaNumerica }) {
  if (ficha.modo === 'anterior-siguiente') {
    return (
      <div className="ficha-antsig-rejilla">
        {ficha.anteriorSiguiente.map((it, idx) => (
          <div key={idx} className="ficha-antsig-item">
            <span className="ficha-sec-casilla ficha-sec-casilla--hueco">
              {ficha.conRespuestas ? it.anterior : ''}
            </span>
            <span className="ficha-sec-casilla ficha-sec-casilla--centro">{it.centro}</span>
            <span className="ficha-sec-casilla ficha-sec-casilla--hueco">
              {ficha.conRespuestas ? it.siguiente : ''}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (ficha.modo === 'tren') {
    return (
      <div className="ficha-sec-lista">
        {ficha.series.map((serie, idx) => (
          <div key={idx} className="ficha-sec-bloque">
            <span className="ficha-sec-etiqueta">{serie.etiqueta}</span>
            <div className="ficha-tren">
              <div className="ficha-tren__loco" aria-hidden="true">
                <svg viewBox="0 0 56 44">
                  <rect x="6" y="16" width="38" height="20" rx="3" fill="none" stroke="#111" strokeWidth="2.2" />
                  <rect x="10" y="6" width="10" height="10" fill="none" stroke="#111" strokeWidth="2" />
                  <rect x="26" y="8" width="16" height="8" fill="none" stroke="#111" strokeWidth="2" />
                  <circle cx="16" cy="39" r="4" fill="#fff" stroke="#111" strokeWidth="2" />
                  <circle cx="34" cy="39" r="4" fill="#fff" stroke="#111" strokeWidth="2" />
                </svg>
              </div>
              {serie.casillas.map((c, ci) => (
                <div key={ci} className="ficha-tren__vagon">
                  <span className={`ficha-sec-casilla${c.oculto ? ' ficha-sec-casilla--hueco' : ''}`}>
                    {!c.oculto || ficha.conRespuestas ? c.valor : ''}
                  </span>
                  <span className="ficha-tren__ruedas" aria-hidden="true">
                    <span />
                    <span />
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (ficha.modo === 'camino' && ficha.series[0]) {
    const casillas = ficha.series[0].casillas;
    const mitad = Math.ceil(casillas.length / 2);
    const fila1 = casillas.slice(0, mitad);
    const fila2 = casillas.slice(mitad).reverse();
    return (
      <div className="ficha-camino">
        <span className="ficha-sec-etiqueta">{ficha.series[0].etiqueta} · Salida → Meta</span>
        <div className="ficha-camino__fila">
          {fila1.map((c, i) => (
            <div key={i} className="ficha-camino__paso">
              <span className={`ficha-sec-casilla ficha-sec-casilla--redonda${c.oculto ? ' ficha-sec-casilla--hueco' : ''}`}>
                {!c.oculto || ficha.conRespuestas ? c.valor : ''}
              </span>
              {i < fila1.length - 1 && <span className="ficha-sec-flecha" aria-hidden="true">→</span>}
            </div>
          ))}
        </div>
        <div className="ficha-camino__giro" aria-hidden="true">↓</div>
        <div className="ficha-camino__fila">
          {fila2.map((c, i) => (
            <div key={i} className="ficha-camino__paso">
              <span className={`ficha-sec-casilla ficha-sec-casilla--redonda${c.oculto ? ' ficha-sec-casilla--hueco' : ''}`}>
                {!c.oculto || ficha.conRespuestas ? c.valor : ''}
              </span>
              {i < fila2.length - 1 && <span className="ficha-sec-flecha" aria-hidden="true">←</span>}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="ficha-sec-lista">
      {ficha.series.map((serie, idx) => (
        <div key={idx} className="ficha-sec-bloque">
          <span className="ficha-sec-etiqueta">{serie.etiqueta}</span>
          <div className="ficha-sec-fila">
            {serie.casillas.map((c, ci) => (
              <div key={ci} className="ficha-sec-celda-wrap">
                <span className={`ficha-sec-casilla${c.oculto ? ' ficha-sec-casilla--hueco' : ''}`}>
                  {!c.oculto || ficha.conRespuestas ? c.valor : ''}
                </span>
                {ci < serie.casillas.length - 1 && <span className="ficha-sec-flecha" aria-hidden="true">→</span>}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function CuerpoUnirPuntos({ ficha }: { ficha: FichaUnirPuntos }) {
  const pts = ficha.puntos;
  const puntosStr = pts.map((p) => `${p.x},${p.y}`).join(' ');
  return (
    <div className="ficha-guia-unica">
      <svg className="ficha-puntos-svg" viewBox="0 0 100 100" role="img" aria-label={`Unir puntos: ${ficha.nombreFigura}`}>
        <rect x="1" y="1" width="98" height="98" rx="3" fill="none" stroke="#888" strokeWidth="0.7" />
        {ficha.conRespuestas && pts.length > 1 && (
          ficha.cerrada ? (
            <polygon points={puntosStr} fill="none" stroke="#111" strokeWidth="1.6" strokeLinejoin="round" />
          ) : (
            <polyline points={puntosStr} fill="none" stroke="#111" strokeWidth="1.6" strokeLinejoin="round" />
          )
        )}
        {pts.map((p) => {
          const dx = p.x >= 50 ? 2.6 : -2.6;
          const dy = p.y >= 50 ? 3.8 : -2.2;
          return (
            <g key={p.n}>
              <circle cx={p.x} cy={p.y} r="1.6" fill="#000" />
              <text
                x={Math.max(4, Math.min(96, p.x + dx))}
                y={Math.max(6, Math.min(96, p.y + dy))}
                textAnchor={p.x >= 50 ? 'start' : 'end'}
                fontFamily={FUENTE_ESCOLAR}
                fontSize="4.2"
                fontWeight="700"
                fill="#111"
              >
                {p.n}
              </text>
            </g>
          );
        })}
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

function CuerpoCompletarPalabra({ ficha }: { ficha: FichaCompletarPalabra }) {
  return (
    <div className="ficha-completar">
      <div className="ficha-banco-silabas" aria-label="Banco de sílabas o letras">
        {ficha.banco.map((b, i) => (
          <span key={i} className={`ficha-banco-chip ficha-banco-chip--c${b.colorIdx}`}>
            {b.texto}
          </span>
        ))}
      </div>
      <div className="ficha-completar-rejilla">
        {ficha.items.map((it) => (
          <div key={it.id} className="ficha-completar-caja">
            <div className="ficha-completar-img">
              {it.dibujoRuta ? (
                <img src={urlDibujo(it.dibujoRuta)} alt={it.pista || it.palabraCompleta} loading="lazy" decoding="async" />
              ) : (
                <span className="ficha-ingles-sin-dibujo">{it.pista || it.palabraCompleta}</span>
              )}
            </div>
            <div className="ficha-completar-palabra">
              <span>{it.antes}</span>
              <span className="ficha-raya-corta">{ficha.conRespuestas ? it.faltante : ''}</span>
              <span>{it.despues}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CuerpoColorearClave({ ficha }: { ficha: FichaColorearClave }) {
  return (
    <div className="ficha-clave-wrap">
      <div className="ficha-clave-barra" aria-label="Clave de colores">
        {ficha.clave.map((c, i) => (
          <div key={i} className="ficha-clave-item">
            <span
              className="ficha-clave-muestra"
              style={{ backgroundColor: ficha.ahorrarTinta ? '#fff' : c.colorHex }}
              aria-hidden="true"
            />
            {c.forma ? <FormaClaveSvg forma={c.forma} /> : <strong>{c.etiqueta}</strong>}
            <span className="ficha-clave-color">{c.colorNombre}</span>
          </div>
        ))}
      </div>
      <div
        className="ficha-mosaico"
        style={{ gridTemplateColumns: `repeat(${ficha.columnas}, minmax(0, 1fr))` }}
      >
        {ficha.celdas.map((claveIdx, idx) => {
          const entrada = ficha.clave[claveIdx] ?? ficha.clave[0];
          return (
            <div
              key={idx}
              className="ficha-mosaico-celda"
              style={
                ficha.conRespuestas
                  ? { backgroundColor: `${entrada.colorHex}55` }
                  : undefined
              }
            >
              {entrada.forma ? <FormaClaveSvg forma={entrada.forma} /> : <span>{entrada.etiqueta}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CuerpoTextoPunteado({ ficha, apodoNino }: { ficha: FichaTextoPunteado; apodoNino?: string }) {
  const textoActivo = (ficha.usarNombreNino && apodoNino?.trim() ? apodoNino.trim() : ficha.textoBase).slice(0, 12);
  const ancho = Math.max(360, textoActivo.length * 46 + 40);

  return (
    <div className="ficha-punteado">
      {ficha.filas.map((fila, idx) => {
        const fontSize = fila.tamano === 'grande' ? 66 : fila.tamano === 'mediano' ? 52 : 40;
        const mostrarTexto = fila.tipo !== 'libre' || ficha.conRespuestas;
        const esModelo = fila.tipo === 'modelo' || (fila.tipo === 'libre' && ficha.conRespuestas);
        const esFantasma = fila.tipo === 'repaso' && ficha.estilo === 'fantasma';
        return (
          <div key={idx} className={`ficha-punteado-fila ficha-punteado-fila--${fila.tamano}`}>
            <svg className="ficha-punteado-svg" viewBox={`0 0 ${ancho} 96`} preserveAspectRatio="xMidYMid meet">
              <line x1="0" y1="16" x2={ancho} y2="16" stroke="#bbb" strokeWidth="1.1" />
              <line x1="0" y1="44" x2={ancho} y2="44" stroke="#bbb" strokeWidth="1.1" strokeDasharray="4 4" />
              <line x1="0" y1="78" x2={ancho} y2="78" stroke="#555" strokeWidth="1.4" />
              {mostrarTexto && (
                <text
                  x={ancho / 2}
                  y="74"
                  textAnchor="middle"
                  fontFamily={FUENTE_ESCOLAR}
                  fontSize={fontSize}
                  fontWeight="700"
                  fill={esModelo ? '#e5e5e5' : esFantasma ? '#d0d0d0' : 'none'}
                  stroke={esModelo ? '#111' : esFantasma ? 'none' : '#333'}
                  strokeWidth={esModelo ? '1.6' : '1.5'}
                  strokeDasharray={!esModelo && !esFantasma ? '1.8 3.2' : undefined}
                  strokeLinecap="round"
                >
                  {textoActivo}
                </text>
              )}
            </svg>
          </div>
        );
      })}
    </div>
  );
}

export function HojaFicha({
  ficha,
  apodoNino,
  encabezado,
}: {
  ficha: FichaGenerada;
  apodoNino?: string;
  encabezado?: EncabezadoInstitucional;
}) {
  const institucion = encabezado?.institucion?.trim() || '';
  const gradoGrupo = encabezado?.gradoGrupo?.trim() || ficha.gradoNombre;
  const periodo = encabezado?.periodo?.trim() || '';
  const sublinea = [gradoGrupo, periodo, ficha.materia].filter(Boolean).join(' · ');

  return (
    <section
      className={`ficha-hoja${ficha.ahorrarTinta ? ' ficha-hoja--tinta' : ''}`}
      aria-label={`Ficha: ${ficha.titulo}`}
    >
      <header className="ficha-hoja__cab">
        <div className="ficha-hoja__cab-izq">
          {encabezado?.logoDataUrl ? (
            <img
              className="ficha-hoja__logo"
              src={encabezado.logoDataUrl}
              alt=""
              width="48"
              height="48"
            />
          ) : (
            <img
              className="ficha-hoja__personaje"
              src={urlDibujo(ficha.personajeRuta)}
              alt=""
              width="42"
              height="42"
              loading="lazy"
              decoding="async"
            />
          )}
          <div className="ficha-hoja__cab-texto">
            {institucion ? (
              <>
                <p className="ficha-hoja__institucion">{institucion}</p>
                <p className="ficha-hoja__marca">{sublinea}</p>
              </>
            ) : (
              <p className="ficha-hoja__marca">
                {NOMBRE} · {sublinea}
              </p>
            )}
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
        {ficha.tipo === 'relacionar' && <CuerpoRelacionar ficha={ficha} />}
        {ficha.tipo === 'secuencia-numerica' && <CuerpoSecuenciaNumerica ficha={ficha} />}
        {ficha.tipo === 'unir-puntos' && <CuerpoUnirPuntos ficha={ficha} />}
        {ficha.tipo === 'completar-palabra' && <CuerpoCompletarPalabra ficha={ficha} />}
        {ficha.tipo === 'colorear-clave' && <CuerpoColorearClave ficha={ficha} />}
        {ficha.tipo === 'texto-punteado' && <CuerpoTextoPunteado ficha={ficha} apodoNino={apodoNino} />}
      </div>

      <footer className="ficha-hoja__pie">
        <span>{institucion || NOMBRE}</span>
        <span>Tema: {ficha.tituloTema}</span>
      </footer>
    </section>
  );
}

/** Hoja carta completa (1 por hoja vertical, o 2 copias iguales por hoja horizontal con línea de corte). */
export function HojaImprimible({
  ficha,
  hojasPorPagina = 1,
  apodoIzq,
  apodoDer,
  encabezado,
}: {
  ficha: FichaGenerada;
  hojasPorPagina?: HojasPorPagina;
  apodoIzq?: string;
  apodoDer?: string;
  encabezado?: EncabezadoInstitucional;
}) {
  if (hojasPorPagina === 2) {
    return (
      <div className="ficha-hoja-doble" aria-label={`Hoja doble: ${ficha.titulo}`}>
        <div className="ficha-hoja-doble__mitad">
          <HojaFicha ficha={ficha} apodoNino={apodoIzq} encabezado={encabezado} />
        </div>
        <div className="ficha-hoja-doble__corte" aria-hidden="true" />
        <div className="ficha-hoja-doble__mitad">
          <HojaFicha ficha={ficha} apodoNino={apodoDer ?? apodoIzq} encabezado={encabezado} />
        </div>
      </div>
    );
  }
  return <HojaFicha ficha={ficha} apodoNino={apodoIzq} encabezado={encabezado} />;
}
