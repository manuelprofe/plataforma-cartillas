// Paquete de proyectar (esqueleto §2.3): solo lee el paquete de la cartilla. No importa nada de los
// datos del colegio ni de Supabase, y no muestra el nombre del docente ni su colegio.
// Rutas: /proyectar (temas) · /proyectar/:tema (menú) · /proyectar/:tema/:material (pantallas) · /proyectar/fin.
// Solo se proyectan materiales públicos: un material con datos de niños no tiene ruta aquí.
import { StrictMode, useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import { createRoot } from 'react-dom/client';
import { esIdCartilla } from '../cartillas';
import { useRuta } from '../navegacion';
import { NOMBRE } from '../marca';
import { Boton, Enlace, Hueco } from '../adultos/base';
import { Icono, type NombreIcono } from '../adultos/Icono';
import { base, cargarIndice, cargarMaterial, cartillasGruposDocente, elegirCartillaMateriales, indiceDe, leePregunta, textoOpcion, useCartillaMateriales, verTexto, type EntradaTema, type Indice, type ItemImagen, type Material, type Opcion, type Palabra, type Ver } from '../materiales/datos';
import { cargarCatalogo, MATERIAS, nombreCartilla, type EntradaCatalogo } from '../pensum/datos';
import { Visual } from '../materiales/Material';
import { resaltar, useCancion } from '../materiales/Cancion';
import { adelantar, detener, sonar, sonarSeguido } from '../materiales/sonido';
import { BotonDespacio } from '../materiales/BotonDespacio';
import { PalabraQueSuena } from '../materiales/PalabraQueSuena';
import { RepasoNino, RepasoTelon } from '../repaso/PantallasRepaso';
import { useCabe } from '../repaso/useCabe';
import { cargarRepaso, temasConRepaso, traerDibujos, type Explicacion } from '../repaso/datos';
import TEXTOS from './textos.json';
import { Cargando, SinRed, TextoQueCabe, Telon } from './Telon';
import { JuegoProyectable, TarjetasJuegos } from './juegos/Juegos';
import { CarreraNaves } from './juegos/CarreraNaves';
import TEXTOS_NAVES from './juegos/textosNaves.json';
import './proyectar.css';
import { rutaDibujo } from '../dibujoColor';
import { Jugar } from '../sala/Jugar';

/** Texto fijo del telón (textos.json) con sus huecos `{nombre}` llenos. */
const tx = (clave: keyof typeof TEXTOS, datos: Record<string, string | number> = {}) => TEXTOS[clave].replace(/\{(\w+)\}/g, (_, k: string) => String(datos[k] ?? ''));

export function montar(raiz: HTMLElement) {
  createRoot(raiz).render(
    <StrictMode>
      <Entrada />
    </StrictMode>,
  );
}

/** Etiqueta legible de materia y grado a partir del identificador, mientras carga el catálogo. */
function etiquetaCartillaId(id: string): string {
  const [mat, gradoStr] = id.split('-');
  const materia =
    mat === 'matematicas' ? 'Matemáticas' : mat === 'espanol' ? 'Español' : mat === 'ingles' ? 'Inglés' : mat === 'artistica' ? 'Artística' : mat;
  const grado = gradoStr === '0' ? 'Transición' : gradoStr ? `${gradoStr}.°` : '';
  return grado ? `${materia} · ${grado}` : materia;
}

let promesaCartillas: Promise<EntradaCatalogo[]> | null = null;
function cargarCartillasConMateriales(): Promise<EntradaCatalogo[]> {
  promesaCartillas ??= cargarCatalogo()
    .then(async (catalogo) => {
      const checks = await Promise.all(
        catalogo.map(async (c) => {
          const idx = await indiceDe(c.id);
          return idx && idx.temas.length > 0 ? c : null;
        }),
      );
      const conMateriales = checks.filter((c): c is EntradaCatalogo => c !== null);
      return conMateriales.length > 0 ? conMateriales : catalogo;
    })
    .catch(() => {
      promesaCartillas = null;
      return [] as EntradaCatalogo[];
    });
  return promesaCartillas;
}

function useCartillasProyectar() {
  const [catalogo, setCatalogo] = useState<EntradaCatalogo[]>([]);
  useEffect(() => {
    let vivo = true;
    void cargarCartillasConMateriales().then((lista) => {
      if (vivo) setCatalogo(lista);
    });
    return () => {
      vivo = false;
    };
  }, []);
  return catalogo;
}

/** /repasar/:cartilla/:tema es el niño repasando solo; lo demás es el telón. */
function Entrada() {
  const [, modo, cartilla = '', tema = ''] = useRuta().split('/');
  if (modo === 'jugar') return <Jugar cartillaId={cartilla} juegoId={decodeURIComponent(tema)} />;
  return modo === 'repasar' ? <RepasoNino cartilla={cartilla} tema={decodeURIComponent(tema)} /> : <Proyectar />;
}

function Proyectar() {
  const ruta = useRuta().replace(/\/+$/, '') || '/proyectar';
  const [, , seg1, seg2, seg3] = ruta.split('/');
  const cartilla = useCartillaMateriales();
  const catalogo = useCartillasProyectar();
  const conCartillaEnRuta = Boolean(seg1 && seg2 && seg3 && esIdCartilla(seg1) && seg3.startsWith('juego-'));
  const cartillaActiva = conCartillaEnRuta ? seg1 : cartilla;

  // Permite abrir /proyectar?cartilla=<id> o /proyectar/<cartilla>/<tema>/juego-… directamente.
  useEffect(() => {
    if (conCartillaEnRuta) {
      elegirCartillaMateriales(seg1);
      return;
    }
    const pedida = new URLSearchParams(location.search).get('cartilla');
    if (esIdCartilla(pedida)) elegirCartillaMateriales(pedida);
  }, [ruta, conCartillaEnRuta, seg1]);

  const actualCat = catalogo.find((c) => c.id === cartillaActiva);
  const etiqueta = actualCat ? nombreCartilla(actualCat) : etiquetaCartillaId(cartillaActiva);

  useEffect(() => {
    document.title = `${etiqueta} · Proyectar · ${NOMBRE}`;
  }, [etiqueta]);

  if (conCartillaEnRuta) {
    return (
      <JuegoProyectable
        cartilla={cartillaActiva}
        etiqueta={etiqueta}
        tema={decodeURIComponent(seg2)}
        id={decodeURIComponent(seg3)}
        conCartillaEnRuta
      />
    );
  }
  const tema = seg1;
  const material = seg2;
  if (tema === 'fin') return <Fin />;
  if (tema === 'carrera-naves') return <CarreraNaves />;
  if (!tema) return <Temas cartilla={cartilla} etiqueta={etiqueta} catalogo={catalogo} />;
  if (!material) return <MenuTema cartilla={cartilla} etiqueta={etiqueta} tema={decodeURIComponent(tema)} />;
  if (material === 'repaso') return <RepasoTelon cartilla={cartilla} etiqueta={etiqueta} tema={decodeURIComponent(tema)} />;
  if (material.startsWith('juego-')) return <JuegoProyectable cartilla={cartilla} etiqueta={etiqueta} tema={decodeURIComponent(tema)} id={decodeURIComponent(material)} />;
  return <Pieza cartilla={cartilla} etiqueta={etiqueta} tema={decodeURIComponent(tema)} id={decodeURIComponent(material)} />;
}

function useIndice(cartilla: string) {
  const [estado, setEstado] = useState<{ cartilla?: string; indice?: Indice; error?: boolean }>({});
  useEffect(() => {
    let vivo = true;
    cargarIndice(cartilla).then(
      (indice) => vivo && setEstado({ cartilla, indice }),
      () => vivo && setEstado({ cartilla, error: true }),
    );
    return () => {
      vivo = false;
    };
  }, [cartilla]);
  return estado.cartilla === cartilla ? estado : {};
}

// ---------------------------------------------------------------- Selector de materia y grado

function SelectorCartilla({
  catalogo,
  valor,
  elegir,
}: {
  catalogo: EntradaCatalogo[];
  valor: string;
  elegir: (id: string) => void;
}) {
  const deGrupos = useMemo(() => cartillasGruposDocente(), []);
  if (catalogo.length === 0) return null;

  const actual = catalogo.find((c) => c.id === valor) ?? catalogo[0];
  const prioritarias = deGrupos
    .map((id) => catalogo.find((c) => c.id === id))
    .filter((c): c is EntradaCatalogo => c !== undefined);

  const materiasGrupo = [...new Set(prioritarias.map((c) => c.materia))];
  const materiasCatalogo = MATERIAS.filter((m) => catalogo.some((c) => c.materia === m));
  const materias = [
    ...materiasGrupo.filter((m) => materiasCatalogo.includes(m as (typeof MATERIAS)[number])),
    ...materiasCatalogo.filter((m) => !materiasGrupo.includes(m)),
  ];
  const grados = catalogo.filter((c) => c.materia === actual.materia).sort((a, b) => a.grado - b.grado);

  const ir = (materia: string, grado: number) => {
    const exacta = catalogo.find((x) => x.materia === materia && x.grado === grado);
    const delDocente = prioritarias.find((x) => x.materia === materia);
    const primera = catalogo.find((x) => x.materia === materia);
    const destino = exacta ?? delDocente ?? primera;
    if (destino) elegir(destino.id);
  };

  return (
    <section className="telon__selector" aria-label="Elegir materia y grado">
      {prioritarias.length > 0 && (
        <div className="telon__selector-fila">
          <span className="telon__selector-etiqueta">Acceso rápido</span>
          <div className="telon__selector-grupo" role="group" aria-label="Cartillas frecuentes">
            {prioritarias.map((c) => (
              <button
                key={`p-${c.id}`}
                type="button"
                className="telon__opcion"
                aria-pressed={actual.id === c.id}
                onClick={() => elegir(c.id)}
              >
                {nombreCartilla(c)}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="telon__selector-fila">
        <span className="telon__selector-etiqueta">Materia</span>
        <div className="telon__selector-grupo" role="group" aria-label="Materia">
          {materias.map((m) => (
            <button
              key={m}
              type="button"
              className="telon__opcion"
              aria-pressed={actual.materia === m}
              onClick={() => ir(m, actual.grado)}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
      <div className="telon__selector-fila">
        <span className="telon__selector-etiqueta">Grado</span>
        <div className="telon__selector-grupo" role="group" aria-label="Grado">
          {grados.map((c) => (
            <button
              key={c.id}
              type="button"
              className="telon__opcion"
              aria-pressed={actual.id === c.id}
              onClick={() => elegir(c.id)}
            >
              {c.gradoNombre}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- Temas y menú del tema

function Temas({
  cartilla,
  etiqueta,
  catalogo,
}: {
  cartilla: string;
  etiqueta: string;
  catalogo: EntradaCatalogo[];
}) {
  const { indice, error } = useIndice(cartilla);
  return (
    <Telon titulo={etiqueta} sub="Elegir tema">
      <main className="telon__cuerpo">
        <SelectorCartilla catalogo={catalogo} valor={cartilla} elegir={elegirCartillaMateriales} />
        <Enlace ruta="/proyectar/carrera-naves" className="tarjeta-t nv__acceso">
          <img className="nv__acceso-img" src={`${import.meta.env.BASE_URL}marca/juegos/portadas/naves.webp`} alt="" width="96" height="96" />
          <span className="nv__acceso-txt">
            <span className="tarjeta-t__titulo">{TEXTOS_NAVES.titulo}</span>
            <span className="tarjeta-t__sub">{TEXTOS_NAVES.para}</span>
          </span>
        </Enlace>
        {error ? (
          <Hueco titulo="No se pudo abrir el tema" texto="Hace falta señal la primera vez, pero las láminas impresas sostienen la clase.">
            <div>
              <Boton onClick={() => location.reload()}>Reintentar</Boton>
            </div>
          </Hueco>
        ) : !indice ? (
          <p role="status" aria-busy="true">Cargando…</p>
        ) : (
          <>
            {indice.temas[0]?.territorio && <p className="telon__lead">{indice.temas[0].territorio.split(',')[0]}</p>}
            <div className="tarjetas">
              {indice.temas.map((t) => {
                const abre = t.estado === 'listo' || t.materiales.length > 0;
                const contenido = (
                  <>
                    <span className="tarjeta-t__titulo">{t.nombre}</span>
                    <span className="tarjeta-t__sub">{t.estado === 'listo' ? t.titulo : abre ? tx('porAhoraCancion') : tx('aquiIra')}</span>
                  </>
                );
                return abre ? (
                  <Enlace key={t.id} ruta={`/proyectar/${t.id}`} className="tarjeta-t">
                    {contenido}
                  </Enlace>
                ) : (
                  <div key={t.id} className="tarjeta-t tarjeta-t--hueco">
                    {contenido}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </main>
    </Telon>
  );
}

const ICONO_TIPO: Record<string, NombreIcono> = { laminas: 'materiales', cancion: 'sonido', prueba: 'lista', ficha: 'documento', decir: 'grupos', caritas: 'estrella' };

function MenuTema({ cartilla, etiqueta, tema }: { cartilla: string; etiqueta: string; tema: string }) {
  const { indice, error } = useIndice(cartilla);
  const e = indice?.temas.find((t) => t.id === tema);
  const [conRepaso, setConRepaso] = useState(false);
  useEffect(() => {
    let vivo = true;
    void temasConRepaso(cartilla).then((temas) => vivo && setConRepaso(temas.includes(tema)));
    return () => {
      vivo = false;
    };
  }, [cartilla, tema]);
  const sub = [etiqueta, e?.territorio].filter(Boolean).join(' · ');
  return (
    <Telon titulo={e?.nombre ?? 'Tema'} sub={sub} atras={{ ruta: '/proyectar', etiqueta: 'Elegir tema' }}>
      {error ? (
        <SinRed />
      ) : !indice ? (
        <Cargando />
      ) : !e ? (
        <main className="telon__cuerpo">
          <Hueco titulo="No encontramos ese tema" texto="Toque «Elegir tema» y escoja otro." />
        </main>
      ) : (
        <main className="telon__cuerpo telon__menu">
          <aside className="telon__guia">
            <img src={`${base()}${indice.guia ?? 'personajes/goma-senalar.webp'}`} width="280" height="320" alt="" />
            <p>{tx('hoyAprendemos', { tema: e.nombre.toLowerCase() })}</p>
          </aside>
          <div className="telon__secciones">
            <div className="tarjetas">
              {conRepaso && (
                <Enlace ruta={`/proyectar/${encodeURIComponent(e.id)}/repaso`} className="tarjeta-t">
                  <span className="tarjeta-t__icono">
                    <Icono nombre="juegos" />
                  </span>
                  <span className="tarjeta-t__titulo">{tx('repaso')}</span>
                  <span className="tarjeta-t__sub">{tx('repasoSub')}</span>
                </Enlace>
              )}
              {tarjetas(e, indice)}
            </div>
            <TarjetasJuegos cartilla={cartilla} tema={e.id} />
          </div>
        </main>
      )}
    </Telon>
  );
}

function tarjetas(e: EntradaTema, _indice: Indice) {
  const lista = e.materiales.filter((m) => m.proyectar !== 'no');
  const juegos = e.juegos ?? [];
  const tiene = (tipo: string) => lista.some((m) => m.tipo === tipo);
  const aplica = (ranura: string) => !e.ranuras || e.ranuras.includes(ranura);
  const hueco = (clave: string, titulo: string, sub: string) => (
    <div key={clave} className="tarjeta-t tarjeta-t--hueco">
      <span className="tarjeta-t__titulo">{titulo}</span>
      <span className="tarjeta-t__sub">{sub}</span>
    </div>
  );
  return (
    <>
      {lista.map((m) => (
        <Enlace key={m.id} ruta={`/proyectar/${e.id}/${m.id}`} className="tarjeta-t">
          <span className="tarjeta-t__icono">
            <Icono nombre={ICONO_TIPO[m.tipo] ?? 'documento'} />
          </span>
          <span className="tarjeta-t__titulo">{m.tipo === 'laminas' ? tx('laminas') : m.titulo.replace(/ ·.*$/, '')}</span>
          <span className="tarjeta-t__sub">{m.tipo === 'laminas' ? tx('palabras', { n: e.palabras ?? 0 }) : m.tipo === 'cancion' ? tx('conLetra') : m.proyectar === 'todo' ? tx('pantallaPorPantalla') : tx('laInstruccion')}</span>
        </Enlace>
      ))}
      {e.misiones?.map((j) => (
        <a key={j.id} href={`/jugar/${encodeURIComponent(_indice.cartilla)}/${encodeURIComponent(j.id)}`} className="tarjeta-t">
          <span className="tarjeta-t__icono">
            <Icono nombre="juegos" />
          </span>
          <span className="tarjeta-t__titulo">{j.titulo}</span>
          <span className="tarjeta-t__sub">{tx('juegoGrupo')}</span>
        </a>
      ))}
      {aplica('laminas') && !tiene('laminas') && hueco('laminas', tx('laminas'), tx('huecoLaminas', { tema: e.nombre.toLowerCase() }))}
      {!e.misiones && juegos.map((j) => hueco(j, j, tx('huecoJuego')))}
      {aplica('cancion') && !tiene('cancion') && hueco('cancion', tx('cancionTema'), tx('huecoCancion', { tema: e.nombre.toLowerCase() }))}
      {aplica('prueba') && !tiene('prueba') && hueco('prueba', tx('elReto'), tx('huecoReto'))}
      {aplica('caritas') && !tiene('caritas') && hueco('caritas', tx('caritas'), tx('huecoCaritas'))}
    </>
  );
}

// ---------------------------------------------------------------- Una pieza: pantallas o canción

function Pieza({ cartilla, etiqueta, tema, id }: { cartilla: string; etiqueta: string; tema: string; id: string }) {
  const [estado, setEstado] = useState<{ material?: Material; nombre?: string; palabras?: Record<string, Explicacion>; listo: boolean; error?: boolean }>({ listo: false });
  useEffect(() => {
    let vivo = true;
    setEstado({ listo: false });
    // Sin las explicaciones (tema sin repaso, sin red) la lámina sale como antes: palabra y dibujo.
    Promise.all([cargarMaterial(tema, id), cargarRepaso(cartilla, tema).catch(() => null)]).then(
      ([r, repaso]) => vivo && setEstado({ material: r.material, nombre: r.entrada?.nombre, palabras: repaso?.palabras, listo: true }),
      () => vivo && setEstado({ listo: true, error: true }),
    );
    return () => {
      vivo = false;
    };
  }, [cartilla, tema, id]);
  const menu = `/proyectar/${encodeURIComponent(tema)}`;
  const { material } = estado;
  // Un material con datos de niños, o que no se proyecta, no tiene pantalla aquí.
  const sirve = material && material.privacidad === 'publico' && material.formatos.proyectar !== 'no';
  if (!estado.listo)
    return (
      <Telon titulo={etiqueta} atras={{ ruta: menu, etiqueta: 'Menú del tema' }}>
        <Cargando />
      </Telon>
    );
  if (estado.error)
    return (
      <Telon titulo={etiqueta} atras={{ ruta: menu, etiqueta: 'Menú del tema' }}>
        <SinRed />
      </Telon>
    );
  if (!sirve)
    return (
      <Telon titulo={etiqueta} atras={{ ruta: menu, etiqueta: 'Menú del tema' }}>
        <main className="telon__cuerpo">
          <Hueco titulo="Aquí irá esta pantalla" texto="Todavía no tiene contenido para proyectar.">
            <div>
              <Boton ruta={menu}>Volver al menú del tema</Boton>
            </div>
          </Hueco>
        </main>
      </Telon>
    );
  const sub = [etiqueta, estado.nombre].filter(Boolean).join(' · ');
  const titulo = material.tipo === 'laminas' ? tx('laminas') : material.titulo;
  const cancion = material.bloques.find((b) => b.tipo === 'cancion');
  return cancion && cancion.tipo === 'cancion' ? (
    <CantoTelon titulo={titulo} sub={sub} menu={menu} audio={cancion.audio} ingles={cancion.ingles} lineas={cancion.lineas} />
  ) : (
    <Pantallas key={material.id} material={material} palabras={material.tipo === 'laminas' ? estado.palabras : undefined} titulo={titulo} sub={sub} menu={menu} />
  );
}

// ---------------------------------------------------------------- Pantallas (láminas, consignas, prueba)

type Diapositiva =
  | { k: 'palabra'; p: Palabra; x?: Explicacion }
  | { k: 'consigna'; iconos: string[]; texto: string; audio?: string }
  | { k: 'item'; fila: string; objetivo: string; audio: string; opciones: Opcion[]; respuesta: number; ver?: Ver; escrita: boolean; leer?: string }
  | { k: 'imagenes'; titulo?: string; columnas: number; items: ItemImagen[]; etiquetas: boolean }
  | { k: 'lienzo'; imagen: string; alt: string }
  | { k: 'tabla'; columnas: string[]; filas: string[][] }
  | { k: 'titulo'; texto: string };

/** Solo lo proyectable: el guion, la clave, las casillas y lo del docente nunca llegan aquí. */
function diapositivas(m: Material, palabras?: Record<string, Explicacion>): Diapositiva[] {
  const todo = m.formatos.proyectar === 'todo';
  const res: Diapositiva[] = [];
  for (const b of m.bloques) {
    if (b.solo === 'docente') continue;
    if (b.tipo === 'consigna') res.push({ k: 'consigna', iconos: b.iconos, texto: b.texto, audio: b.audio });
    else if (b.tipo === 'lienzo') res.push({ k: 'lienzo', imagen: b.imagen, alt: b.alt });
    else if (todo && b.tipo === 'palabra') res.push({ k: 'palabra', p: b, x: palabras?.[b.palabra] });
    else if (todo && b.tipo === 'item-prueba') res.push({ k: 'item', fila: b.fila, objetivo: b.objetivo, audio: b.audio, opciones: b.opciones, respuesta: b.respuesta, ver: b.ver, escrita: leePregunta(b.ver, m.cartilla), leer: b.leer });
    else if (todo && b.tipo === 'imagenes') res.push({ k: 'imagenes', titulo: b.titulo, columnas: b.columnas, items: b.items, etiquetas: b.etiquetas });
    else if (todo && b.tipo === 'tabla') res.push({ k: 'tabla', columnas: b.columnas, filas: b.filas });
    else if (todo && b.tipo === 'titulo' && m.tipo === 'prueba') res.push({ k: 'titulo', texto: b.texto });
  }
  return res;
}

/** La palabra, qué es y un ejemplo dibujado con la parte que la muestra resaltada. */
function LaminaExplicada({ p, x, oir }: { p: Palabra; x: Explicacion; oir: () => void }) {
  const caja = useCabe<HTMLButtonElement>(p.palabra);
  const [antes, parte, despues] = x.ejemplo.includes('[') ? x.ejemplo.split(/[[\]]/) : [x.ejemplo, '', ''];
  return (
    <button type="button" ref={caja} className="lamx" onClick={oir} aria-label={`Oír ${p.palabra}`}>
      <span className="lamx__palabra"><PalabraQueSuena texto={p.palabra.charAt(0).toUpperCase() + p.palabra.slice(1)} /></span>
      {p.suena && <span className="deck__suena">{tx('suena', { suena: p.suena })}</span>}
      <span className="lamx__que">{x.que}</span>
      <span className="lamx__ejemplo">
        <span className="lamx__dibujos">
          {x.dibujos.map((d, k) => (
            <img key={`${k}${d}`} src={rutaDibujo(base(), d)} width="160" height="160" alt="" />
          ))}
        </span>
        <span className="lamx__frase">
          {antes}
          {parte && <mark>{parte}</mark>}
          {despues}
        </span>
        {x.ejemploEs && <span className="lamx__es">{x.ejemploEs}</span>}
      </span>
    </button>
  );
}

/** Lo que dice una pantalla, en orden. */
function vocesDe(d: ReturnType<typeof diapositivas>[number]): string[] {
  if (d.k === 'palabra' && d.x) {
    const idioma = d.p.audio?.startsWith('tts:es') ? 'es-CO' : 'en-US';
    return [d.p.audio ?? `tts:${idioma}:${d.p.palabra}`, `tts:es-CO:${d.x.que}`, `tts:${idioma}:${d.x.ejemplo.replace(/[[\]]/g, '')}`];
  }
  const audio = d.k === 'palabra' ? d.p.audio : d.k === 'item' || d.k === 'consigna' ? d.audio : undefined;
  return audio ? [audio] : [];
}

function Pantallas({ material, palabras, titulo, sub, menu }: { material: Material; palabras?: Record<string, Explicacion>; titulo: string; sub: string; menu: string }) {
  const slides = useMemo(() => diapositivas(material, palabras), [material, palabras]);
  const [i, setI] = useState(0);
  const [visto, setVisto] = useState<number | null>(null);
  const n = slides.length;
  const d = slides[i];
  useEffect(() => traerDibujos(Object.values(palabras ?? {}).flatMap((x) => x.dibujos.map((r) => rutaDibujo(base(), r)))), [palabras]);

  const oir = useCallback(
    (lento: boolean) => {
      if (!d) return;
      if (d.k === 'palabra' && d.x && !lento) sonarSeguido(vocesDe(d));
      else if (d.k === 'palabra') sonar(d.p.audio, { despacio: lento });
      else if (d.k === 'item') sonar(d.audio, { veces: 2, despacio: lento });
      else if (d.k === 'consigna') sonar(d.audio, { despacio: lento });
    },
    [d],
  );
  // Al llegar a una pantalla suena sola (se llegó con un toque o una tecla).
  useEffect(() => {
    setVisto(null);
    oir(false);
    // La que sigue se va trayendo mientras miran esta.
    adelantar(slides.slice(i, i + 3).flatMap(vocesDe));
    return detener;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  const pasar = (delta: number) => setI((x) => Math.max(0, Math.min(n - 1, x + delta)));
  const alTecla = (e: KeyboardEvent) => {
    if (e.key === ' ') oir(false);
    else if (e.key === 'd' || e.key === 'D') oir(true);
    else if (e.key === 'ArrowRight' || e.key === 'PageDown') pasar(1);
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') pasar(-1);
  };

  if (!d)
    return (
      <Telon titulo={titulo} sub={sub} atras={{ ruta: menu, etiqueta: 'Menú del tema' }}>
        <main className="telon__cuerpo">
          <Hueco titulo="Aquí irá esta pantalla" />
        </main>
      </Telon>
    );
  return (
    <Telon titulo={titulo} sub={sub} atras={{ ruta: menu, etiqueta: 'Menú del tema' }} ayuda alTecla={alTecla}>
      <main className="deck" aria-live="polite">
        {d.k === 'palabra' && d.x && <LaminaExplicada p={d.p} x={d.x} oir={() => oir(false)} />}
        {d.k === 'palabra' && !d.x && (
          <button type="button" className="deck__lamina" onClick={() => oir(false)} aria-label={`Oír ${d.p.palabra}`}>
            <Visual p={d.p} tam={400} color />
            <span className="deck__texto">
              <TextoQueCabe className="deck__palabra" texto={d.p.palabra}><PalabraQueSuena texto={d.p.palabra} /></TextoQueCabe>
              {d.p.suena && <span className="deck__suena">{tx('suena', { suena: d.p.suena })}</span>}
            </span>
          </button>
        )}
        {d.k === 'consigna' && (
          <div className="deck__consigna">
            {d.iconos.length > 0 && (
              <span className="deck__iconos">
                {d.iconos.map((x) => (
                  <img key={x} src={rutaDibujo(base(), x)} width="120" height="120" alt="" />
                ))}
              </span>
            )}
            <p>{d.texto}</p>
          </div>
        )}
        {d.k === 'titulo' && <h2 className="deck__titulo-caja"><TextoQueCabe className="deck__titulo" texto={d.texto} varias /></h2>}
        {d.k === 'imagenes' && (
          <div className="deck__imagenes">
            {d.titulo && <h2 className="deck__imagenes-tit">{d.titulo}</h2>}
            <ul className="deck__rejilla" style={{ ['--cols' as string]: Math.min(d.columnas, 4) }}>
              {d.items.map((it, k) => (
                <li key={k} className="deck__celda">
                  <Visual p={it} tam={120} color />
                  {d.etiquetas && it.palabra && <span className="deck__celda-txt">{it.palabra}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
        {d.k === 'lienzo' && <img className="deck__lienzo" src={base() + d.imagen} alt={d.alt} width={1200} height={520} />}
        {d.k === 'tabla' && (
          <div className="deck__tabla-wrap">
            <table className="deck__tabla">
              <thead>
                <tr>
                  {d.columnas.map((c) => (
                    <th key={c} scope="col">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {d.filas.map((f, k) => (
                  <tr key={k}>
                    {f.map((cel, j) => (
                      <td key={j}>{cel}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {d.k === 'item' && (
          <div className="deck__item">
            <p className={d.escrita ? 'deck__pregunta' : 'deck__escucha'}>
              {d.escrita ? (
                d.objetivo
              ) : (
                <>
                  <Icono nombre="sonido" />
                  {tx(d.leer ? 'leeSenala' : 'escuchaSenala')}
                </>
              )}
            </p>
            {d.leer && <p className="deck__leer">{d.leer}</p>}
            <ol
              className={`deck__opciones${verTexto(d.ver) && d.opciones.some((o) => textoOpcion(o).length > 22) ? ' deck__opciones--largas' : ''}`}
              style={{ '--n': d.opciones.length } as CSSProperties}
            >
              {d.opciones.map((o, k) => {
                const correcta = k + 1 === d.respuesta;
                const marcada = visto !== null && correcta;
                return (
                  <li key={k}>
                    <button type="button" className={`deck__opcion${marcada ? ' deck__opcion--si' : ''}`} onClick={() => setVisto(k)} aria-label={verTexto(d.ver) ? `${textoOpcion(o)}${marcada ? ', la respuesta' : ''}` : marcada ? `${o.palabra}, la que sonó` : `Opción ${k + 1}`}>
                      {d.ver !== 'texto' && <Visual p={o} tam={200} color />}
                      {verTexto(d.ver) && <span className={`deck__rotulo${d.ver === 'texto' ? ' deck__rotulo--solo' : ''}`}>{textoOpcion(o)}</span>}
                      {marcada && !verTexto(d.ver) && <span className="deck__respuesta">{o.palabra}</span>}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </main>
      <div className="deck__ctl">
        <button type="button" className="deck__btn" onClick={() => pasar(-1)} disabled={i === 0} aria-label="Anterior">
          <Icono nombre="anterior" />
        </button>
        <button type="button" className="deck__btn deck__btn--primario" onClick={() => oir(false)}>
          <Icono nombre="sonido" />
          Otra vez
        </button>
        <BotonDespacio clase="deck__btn deck__btn--tortuga" alTocar={() => oir(true)} rotulo />
        <button type="button" className="deck__btn" onClick={() => pasar(1)} disabled={i === n - 1} aria-label="Siguiente">
          <Icono nombre="siguiente" />
        </button>
        <span className="deck__cuenta">
          {i + 1} de {n}
        </span>
      </div>
    </Telon>
  );
}

// ---------------------------------------------------------------- Canción en el telón

function CantoTelon({ titulo, sub, menu, audio, ingles, lineas }: { titulo: string; sub: string; menu: string; audio: string; ingles: string[]; lineas: { t: number; seccion: string; texto: string }[] }) {
  const c = useCancion(audio, lineas);
  const alTecla = (e: KeyboardEvent) => {
    if (e.key === ' ') c.alternar();
    else if (e.key === 'd' || e.key === 'D') c.alternarDespacio();
    else if (e.key === 'ArrowRight') c.ir(c.activo + 1);
    else if (e.key === 'ArrowLeft') c.ir(c.activo - 1);
  };
  // Ventana de la letra: la que suena, la anterior y las que siguen (siempre hay letra a la vista).
  const desde = Math.max(0, Math.min(c.activo - 1, lineas.length - 5));
  const visibles = lineas.slice(desde, desde + 5);
  return (
    <Telon titulo={titulo} sub={sub} atras={{ ruta: menu, etiqueta: 'Menú del tema' }} alTecla={alTecla}>
      <main className="deck deck--canto">
        <ol className="canto" aria-label="Letra de la canción">
          {visibles.map((l, k) => {
            const i = desde + k;
            return (
              <li key={i}>
                {(k === 0 || lineas[i - 1]?.seccion !== l.seccion) && <span className="canto__seccion">{l.seccion}</span>}
                <button type="button" className={`canto__linea${i === c.activo ? ' canto__linea--suena' : ''}`} aria-current={i === c.activo ? 'true' : undefined} onClick={() => c.ir(i)}>
                  {resaltar(l.texto, ingles)}
                </button>
              </li>
            );
          })}
        </ol>
      </main>
      <div className="deck__ctl">
        <button type="button" className="deck__btn" onClick={() => c.ir(c.activo - 1)} aria-label="Línea anterior">
          <Icono nombre="anterior" />
        </button>
        <button type="button" className="deck__btn deck__btn--primario" onClick={c.alternar}>
          <Icono nombre={c.sonando ? 'pausa' : 'reproducir'} />
          {c.sonando ? 'Pausar' : 'Cantar'}
        </button>
        <button type="button" className="deck__btn" onClick={c.desdeInicio}>
          Desde el inicio
        </button>
        <button type="button" className="deck__btn" aria-pressed={c.despacio} onClick={c.alternarDespacio}>
          <Icono nombre="despacio" />
          Despacio
        </button>
        <button type="button" className="deck__btn" onClick={() => c.ir(c.activo + 1)} aria-label="Línea siguiente">
          <Icono nombre="siguiente" />
        </button>
        <span className="deck__cuenta">{Math.max(1, c.activo + 1)} de {lineas.length}</span>
      </div>
    </Telon>
  );
}

function Fin() {
  return (
    <div className="telon">
      <main className="telon__cuerpo telon__fin">
        <h1>Proyección terminada</h1>
        <div className="acciones">
          <Boton ruta="/proyectar">Volver a proyectar</Boton>
          <Boton variante="primario" ruta="/docente">
            Ir a mi inicio
          </Boton>
        </div>
      </main>
    </div>
  );
}
