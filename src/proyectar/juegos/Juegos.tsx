// Juegos para proyectar al salón completo: los opera el docente, no piden internet (después de la primera carga) ni IA,
// y se arman con los datos de la cartilla. Rutas: /proyectar/<tema>/juego-<tipo>[.periodo] o /proyectar/<cartilla>/<tema>/juego-<tipo>[.periodo].
import { useEffect } from 'react';
import { Boton, Enlace, Hueco } from '../../adultos/base';
import { rutaCartilla } from '../../cartillas';
import { traerDibujos } from '../../repaso/datos';
import { Cargando, SinRed, Telon } from '../Telon';
import { ofertas, partirTemas, tieneMaterial, useContexto, type Alcance, type TipoJuego } from './datos';
import { contarPreguntasNaves } from './preguntasNaves';
import TEXTOS_NAVES from './textosNaves.json';
import { portadaDe, textoAlcance, tj } from './Escena';
import { Ruleta } from './Ruleta';
import { Bingo, sufijoAlcance } from './Bingo';
import { CartonesBingo } from './CartonesBingo';
import { MemoriaGigante } from './MemoriaGigante';
import { Intruso } from './Intruso';
import { Semaforo } from './Semaforo';
import { Secuencia } from './Secuencia';
import './juegos.css';
import { rutaDibujo } from '../../dibujoColor';

const TIPOS = ['ruleta', 'bingo', 'memoria', 'secuencia', 'carrera', 'intruso', 'semaforo'] as const;

/** `juego-bingo.periodo` → tipo y alcance; `juego-bingo-cartones` es la hoja para imprimir. */
export function leerIdJuego(id: string): { tipo: TipoJuego; alcance: Alcance; cartones: boolean } | null {
  const m = /^juego-([a-z]+)(-cartones)?(\.periodo)?$/.exec(id);
  if (!m || !(TIPOS as readonly string[]).includes(m[1])) return null;
  return { tipo: m[1] as TipoJuego, alcance: m[3] ? 'periodo' : 'tema', cartones: Boolean(m[2]) };
}

function entroDesdeAula(): boolean {
  if (typeof window === 'undefined') return false;
  if (new URLSearchParams(window.location.search).get('desde') === 'aula') return true;
  return document.referrer.includes('/docente/juegos/aula');
}

/** Las tarjetas de juego del menú de un tema en su propia sección (solo los que ese tema sí da). */
export function TarjetasJuegos({ cartilla, tema }: { cartilla: string; tema: string }) {
  const { ctx } = useContexto(cartilla, tema);
  if (!ctx) return null;
  const lista = ofertas(ctx);
  const navesTema = contarPreguntasNaves(ctx.repasos, [tema]) > 0;
  const navesPeriodo =
    !navesTema &&
    ctx.periodo !== undefined &&
    ctx.temasPeriodo.length > 1 &&
    contarPreguntasNaves(
      ctx.repasos,
      ctx.temasPeriodo.map((t) => t.id),
    ) > 0;
  const alcanceNaves: Alcance | null = navesTema ? 'tema' : navesPeriodo ? 'periodo' : null;
  if (lista.length === 0 && !alcanceNaves) return null;
  const temasNavesUrl =
    alcanceNaves === 'periodo'
      ? ctx.temasPeriodo.map((t) => encodeURIComponent(t.id)).join('+')
      : encodeURIComponent(tema);
  return (
    <section className="telon__seccion-juegos" aria-labelledby="telon-juegos-titulo">
      <h2 id="telon-juegos-titulo" className="telon__subtitulo">
        {tj('seccionAula')}
      </h2>
      <div className="tarjetas">
        {lista.map((o) => (
          <Enlace key={`${o.tipo}-${o.alcance}`} ruta={`/proyectar/${encodeURIComponent(tema)}/juego-${o.tipo}${sufijoAlcance(o.alcance)}`} className="tarjeta-t tarjeta-t--juego">
            <img className="tarjeta-t__portada" src={portadaDe(o.tipo)} alt="" width="96" height="96" loading="lazy" />
            <span className="tarjeta-t__titulo">{tj(`juegos.${o.tipo}.nombre`)}</span>
            <span className="tarjeta-t__sub">{tj(`juegos.${o.tipo}.para`)}</span>
            <span className="tarjeta-t__sub tarjeta-t__alcance">{textoAlcance(o.alcance, ctx)}</span>
          </Enlace>
        ))}
        {alcanceNaves && (
          <Enlace
            key={`naves-${alcanceNaves}`}
            ruta={`/proyectar/carrera-naves?cartilla=${encodeURIComponent(cartilla)}&temas=${temasNavesUrl}`}
            className="tarjeta-t tarjeta-t--juego"
          >
            <img className="tarjeta-t__portada" src={`${import.meta.env.BASE_URL}marca/juegos/portadas/naves.webp`} alt="" width="96" height="96" loading="lazy" />
            <span className="tarjeta-t__titulo">{TEXTOS_NAVES.titulo}</span>
            <span className="tarjeta-t__sub">{TEXTOS_NAVES.para}</span>
            <span className="tarjeta-t__sub tarjeta-t__alcance">{textoAlcance(alcanceNaves, ctx)}</span>
          </Enlace>
        )}
      </div>
    </section>
  );
}

export function JuegoProyectable({
  cartilla,
  etiqueta,
  tema,
  id,
  conCartillaEnRuta = false,
}: {
  cartilla: string;
  etiqueta: string;
  tema: string;
  id: string;
  conCartillaEnRuta?: boolean;
}) {
  const juego = leerIdJuego(id);
  const desdeAula = entroDesdeAula();
  const esMultitema = partirTemas(tema).length > 1;
  const menu = desdeAula
    ? '/docente/juegos/aula'
    : esMultitema
      ? `/proyectar?cartilla=${encodeURIComponent(cartilla)}`
      : `/proyectar/${encodeURIComponent(tema)}`;
  const etiquetaVolver = desdeAula ? tj('volverAula') : esMultitema ? tj('volverTemas') : tj('volver');
  const etiquetaAtras = desdeAula ? tj('seccionAula') : esMultitema ? tj('elegirTema') : tj('menuTema');
  const temaUrl = tema.split('+').map(encodeURIComponent).join('+');
  const rutaTemaBase = conCartillaEnRuta
    ? `/proyectar/${encodeURIComponent(cartilla)}/${temaUrl}`
    : `/proyectar/${temaUrl}`;
  const sufijoDesde = desdeAula ? '?desde=aula' : '';
  const { ctx, error } = useContexto(cartilla, tema);
  // Los dibujos se traen de una vez: si el internet del colegio se cae a mitad del juego, no quedan cuadros vacíos.
  const alcance = juego?.alcance;
  useEffect(() => {
    if (!ctx || !alcance) return;
    const raiz = rutaCartilla(ctx.cartilla);
    traerDibujos(ctx.items[alcance].map((it) => rutaDibujo(raiz, it.imagen)));
    void document.fonts?.load("24px 'Didact Gothic'");
  }, [ctx, alcance]);
  const marcoBase = { atras: { ruta: menu, etiqueta: etiquetaAtras } };
  if (error) return <Telon titulo={etiqueta} {...marcoBase}><SinRed /></Telon>;
  if (!ctx) return <Telon titulo={etiqueta} {...marcoBase}><Cargando /></Telon>;
  const ofrecido = Boolean(juego && juego.tipo !== 'carrera' && tieneMaterial(ctx, juego.tipo, juego.alcance));
  const subTema =
    ctx.temas.length > 2
      ? tj('nTemas', { n: ctx.temas.length })
      : ctx.temas.length === 2
        ? `${ctx.temas[0].nombre} + ${ctx.temas[1].nombre}`
        : ctx.tema.nombre;
  if (!juego || !ofrecido) return <SinMaterial sub={subTema} menu={menu} etiqueta={etiqueta} etiquetaVolver={etiquetaVolver} />;
  if (juego.cartones) return <CartonesBingo ctx={ctx} alcance={juego.alcance} menu={`${rutaTemaBase}/juego-bingo${sufijoAlcance(juego.alcance)}${sufijoDesde}`} />;
  const marco = { titulo: tj(`juegos.${juego.tipo}.titulo`), sub: [etiqueta, subTema].join(' · '), ...marcoBase };
  const props = { ctx, alcance: juego.alcance, marco, menu, etiquetaVolver };
  const claveJuego = `${cartilla}/${tema}/${juego.tipo}/${juego.alcance}`;
  switch (juego.tipo) {
    case 'ruleta':
      return <Ruleta key={claveJuego} {...props} />;
    case 'bingo':
      return <Bingo key={claveJuego} {...props} rutaCartones={`${rutaTemaBase}/juego-bingo-cartones${sufijoAlcance(juego.alcance)}${sufijoDesde}`} />;
    case 'memoria':
      return <MemoriaGigante key={claveJuego} {...props} />;
    case 'intruso':
      return <Intruso key={claveJuego} {...props} />;
    case 'semaforo':
      return <Semaforo key={claveJuego} {...props} />;
    case 'secuencia':
      return <Secuencia key={claveJuego} {...props} />;
    default:
      return <SinMaterial sub={subTema} menu={menu} etiqueta={etiqueta} etiquetaVolver={etiquetaVolver} />;
  }
}

function SinMaterial({ sub, menu, etiqueta, etiquetaVolver }: { sub: string; menu: string; etiqueta: string; etiquetaVolver: string }) {
  return (
    <Telon titulo={etiqueta} sub={sub} atras={{ ruta: menu, etiqueta: etiquetaVolver }}>
      <main className="telon__cuerpo">
        <Hueco titulo={tj('sinMaterial')}>
          <div>
            <Boton ruta={menu}>{etiquetaVolver}</Boton>
          </div>
        </Hueco>
      </main>
    </Telon>
  );
}
