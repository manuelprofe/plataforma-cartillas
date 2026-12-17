// Videos para repasar: los videos de recursos ordenados por tema (no por grado), para que cualquier niño
// repase lo que necesite. Trae un buscador que perdona errores de ortografía y sugiere palabras para quienes
// apenas aprenden a leer y escribir (cada sugerencia se puede escuchar).
import { MagnifyingGlass, PlayCircle, SpeakerHigh, X } from '@phosphor-icons/react';
import { useEffect, useMemo, useState } from 'react';
import { activarAudio, decir, sonar } from '../audio';

interface TemaVideo {
  materia: string;
  tema: string;
  dice: string;
  grados: number[];
  videos: { id: string; titulo: string; canal: string }[];
}

const MATERIAS = ['Todos', 'Español', 'Matemáticas', 'Inglés', 'Artística'] as const;

// Para quien apenas empieza a leer y a escribir: palabras cortas que se pueden tocar y escuchar.
const PRIMERAS_PALABRAS = [
  { texto: 'Vocales', busca: 'vocales' },
  { texto: 'Mi nombre', busca: 'nombre' },
  { texto: 'Sílabas', busca: 'silabas' },
  { texto: 'Letras', busca: 'letras' },
  { texto: 'Rimas', busca: 'rimas' },
  { texto: 'Cuentos', busca: 'cuento' },
  { texto: 'Escribir', busca: 'escrib' },
  { texto: 'Números', busca: 'numeros' },
];

// Lo que un niño suele teclear o decir, y a qué tema lleva.
const SINONIMOS: Record<string, string> = {
  abecedario: 'letras', abc: 'letras', alfabeto: 'letras', a: 'vocales', e: 'vocales', i: 'vocales', o: 'vocales', u: 'vocales',
  leer: 'letras silabas', lectura: 'letras silabas', escribir: 'escribo trazos letras', escritura: 'escribo trazos letras',
  ma: 'silabas', me: 'silabas', mi: 'silabas nombre', mo: 'silabas', mu: 'silabas', pa: 'silabas', sa: 'silabas', la: 'silabas',
  contar: 'numeros cuantos', sumar: 'sumas juntar', restar: 'restas', figuras: 'formas', dibujar: 'dibujo trazos',
  cancion: 'canciones rondas', canciones: 'canciones rondas', colores: 'colores', animales: 'animales',
};

const limpiar = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-zñ0-9 ]+/g, ' ').trim();

function distancia(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 1) return 2;
  const m = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return m[a.length][b.length];
}

function puntaje(t: TemaVideo, consulta: string): number {
  const texto = limpiar(`${t.tema} ${t.dice}`);
  const palabras = texto.split(' ').filter(Boolean);
  const delTema = limpiar(t.tema).split(' ').filter(Boolean);
  const buscadas = limpiar(consulta).split(' ').filter(Boolean).flatMap((w) => [w, ...(SINONIMOS[w]?.split(' ') ?? [])]);
  let p = 0;
  for (const w of buscadas) {
    if (texto.includes(w)) p += limpiar(t.tema).includes(w) ? 3 : 1;
    else if (w.length >= 4 && delTema.some((x) => distancia(x, w) <= 1)) p += 3;
    else if (w.length >= 4 && palabras.some((x) => distancia(x, w) <= 1)) p += 1;
  }
  return p;
}

export function VistaVideos({ idioma }: { idioma: string }) {
  const [temas, setTemas] = useState<TemaVideo[] | null>(null);
  const [materia, setMateria] = useState<(typeof MATERIAS)[number]>('Todos');
  const [consulta, setConsulta] = useState('');
  const [abierto, setAbierto] = useState<{ tema: TemaVideo; idx: number } | null>(null);

  useEffect(() => {
    let vivo = true;
    fetch(`${import.meta.env.BASE_URL}biblioteca/videos-ninos.json`)
      .then((r) => r.json())
      .then((j: TemaVideo[]) => vivo && setTemas(j))
      .catch(() => vivo && setTemas([]));
    return () => { vivo = false; };
  }, []);

  const hablar = (t: string) => { activarAudio(); sonar('toque'); decir(t, idioma); };

  const lista = useMemo(() => {
    if (!temas) return [];
    const base = materia === 'Todos' ? temas : temas.filter((t) => t.materia === materia);
    if (!limpiar(consulta)) return base;
    return base.map((t) => ({ t, p: puntaje(t, consulta) })).filter((x) => x.p > 0).sort((a, b) => b.p - a.p).map((x) => x.t);
  }, [temas, materia, consulta]);

  // Sugerencias mientras escribe: nombres de temas que se parecen a lo escrito.
  const sugeridos = useMemo(() => {
    const q = limpiar(consulta);
    if (!temas || q.length < 1) return [];
    return temas.map((t) => ({ t, p: puntaje(t, consulta) })).filter((x) => x.p > 0).sort((a, b) => b.p - a.p)
      .map((x) => x.t.tema).filter((n, i, a) => a.indexOf(n) === i).slice(0, 5);
  }, [temas, consulta]);

  const grupos = useMemo(() => {
    const m = new Map<string, TemaVideo[]>();
    for (const t of lista) m.set(t.materia, [...(m.get(t.materia) ?? []), t]);
    return MATERIAS.slice(1).filter((x) => m.has(x)).map((x) => [x, m.get(x)!] as [string, TemaVideo[]]);
  }, [lista]);

  return (
    <section aria-label="Videos para repasar" className="vv">
      <div className="subvista__encabezado vv__encabezado">
        <div>
          <h2 className="subvista__titulo">Videos para repasar</h2>
          <p className="subvista__intro">Escoge un tema y mira el video las veces que quieras.</p>
        </div>
        <button type="button" className="casa__btn-icono casa__btn-icono--voz" aria-label="Escuchar la ayuda de videos"
          onClick={() => hablar('Busca un tema o toca una palabra para ver su video. Puedes verlo las veces que quieras.')}>
          <SpeakerHigh size={26} weight="duotone" aria-hidden="true" />
        </button>
      </div>

      <div className="vv__buscar">
        <MagnifyingGlass size={26} weight="bold" aria-hidden="true" />
        <input type="text" enterKeyHint="search" value={consulta} onChange={(e) => setConsulta(e.target.value)} placeholder="¿Qué quieres repasar?"
          aria-label="Buscar un video por tema" autoComplete="off" />
        {consulta && (
          <button type="button" className="vv__borrar" aria-label="Borrar lo escrito" onClick={() => setConsulta('')}>
            <X size={20} weight="bold" aria-hidden="true" />
          </button>
        )}
      </div>

      {sugeridos.length > 0 && limpiar(consulta) && (
        <div className="vv__sugerencias" role="list" aria-label="Sugerencias">
          <span>¿Quisiste decir?</span>
          {sugeridos.map((s) => (
            <button key={s} type="button" role="listitem" className="vv__chip" onClick={() => { setConsulta(s); hablar(s); }}>{s}</button>
          ))}
        </div>
      )}

      <div className="vv__primeras" aria-label="Para aprender a leer y escribir">
        <strong>Para aprender a leer y escribir</strong>
        <div>
          {PRIMERAS_PALABRAS.map((w) => (
            <button key={w.texto} type="button" className="vv__palabra" onClick={() => { setConsulta(w.busca); hablar(w.texto); }}>
              <SpeakerHigh size={18} weight="duotone" aria-hidden="true" /> {w.texto}
            </button>
          ))}
        </div>
      </div>

      <div className="vv__materias" role="tablist" aria-label="Materia">
        {MATERIAS.map((m) => (
          <button key={m} type="button" role="tab" aria-selected={materia === m} className={`vv__materia${materia === m ? ' vv__materia--activa' : ''}`}
            data-materia={m} onClick={() => setMateria(m)}>{m}</button>
        ))}
      </div>

      {temas === null && <p className="subvista__intro">Buscando videos…</p>}
      {temas && lista.length === 0 && (
        <p className="vv__vacio">No encontré ese tema. Prueba con otra palabra, como «letras», «números» o «colores».</p>
      )}

      {grupos.map(([nombre, items]) => (
        <div key={nombre} className="vv__grupo" data-materia={nombre}>
          <h3 className="vv__materia-titulo">{nombre}</h3>
          <div className="vv__rejilla">
            {items.map((t) => (
              <div key={`${t.materia}-${t.tema}`} className="vv__tarjeta">
                <button type="button" className="vv__ver" onClick={() => { hablar(t.tema); setAbierto({ tema: t, idx: 0 }); }}>
                  <PlayCircle size={36} weight="duotone" aria-hidden="true" />
                  <span>{t.tema}</span>
                </button>
                <button type="button" className="vv__oir" aria-label={`Escuchar: ${t.tema}`} onClick={() => hablar(t.tema)}>
                  <SpeakerHigh size={20} weight="duotone" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}

      {abierto && (
        <div className="vv__modal" role="dialog" aria-modal="true" aria-label={abierto.tema.tema} onClick={() => setAbierto(null)}>
          <div className="vv__caja" onClick={(e) => e.stopPropagation()}>
            <div className="vv__caja-cab">
              <strong>{abierto.tema.tema}</strong>
              <button type="button" className="vv__cerrar" aria-label="Cerrar el video" onClick={() => setAbierto(null)}><X size={24} weight="bold" aria-hidden="true" /></button>
            </div>
            <div className="vv__video">
              <iframe key={abierto.tema.videos[abierto.idx].id} title={abierto.tema.tema} loading="lazy" allowFullScreen
                src={`https://www.youtube-nocookie.com/embed/${abierto.tema.videos[abierto.idx].id}?rel=0&modestbranding=1`}
                allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" />
            </div>
            {abierto.tema.videos.length > 1 && (
              <div className="vv__otros">
                {abierto.tema.videos.map((v, i) => (
                  <button key={v.id} type="button" className={`vv__chip${i === abierto.idx ? ' vv__chip--activo' : ''}`} onClick={() => setAbierto({ ...abierto, idx: i })}>Video {i + 1}</button>
                ))}
              </div>
            )}
            <a className="vv__externo" href={`https://www.youtube.com/watch?v=${abierto.tema.videos[abierto.idx].id}`} target="_blank" rel="noopener noreferrer">
              Si no se ve, ábrelo en YouTube
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
