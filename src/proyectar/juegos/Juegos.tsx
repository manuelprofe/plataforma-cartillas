// Juegos para proyectar al salón completo: los opera el docente, no piden internet (después de la primera carga) ni IA,
// y se arman con los datos de la cartilla. Rutas: /proyectar/<tema>/juego-<tipo>[.periodo].
import { useEffect } from 'react';
import { Boton, Enlace, Hueco } from '../../adultos/base';
import { base } from '../../materiales/datos';
import { traerDibujos } from '../../repaso/datos';
import { Cargando, SinRed, Telon } from '../Telon';
import { ofertas, useContexto, type Alcance, type Contexto, type TipoJuego } from './datos';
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

/** Las tarjetas de juego del menú de un tema (solo los que ese tema sí da). */
export function TarjetasJuegos({ cartilla, tema }: { cartilla: string; tema: string }) {
  const { ctx } = useContexto(cartilla, tema);
  if (!ctx) return null;
  return (
    <>
      {ofertas(ctx).map((o) => (
        <Enlace key={`${o.tipo}-${o.alcance}`} ruta={`/proyectar/${encodeURIComponent(tema)}/juego-${o.tipo}${sufijoAlcance(o.alcance)}`} className="tarjeta-t tarjeta-t--juego">
          <img className="tarjeta-t__portada" src={portadaDe(o.tipo)} alt="" width="96" height="96" loading="lazy" />
          <span className="tarjeta-t__titulo">{tj(`juegos.${o.tipo}.nombre`)}</span>
          <span className="tarjeta-t__sub">{tj(`juegos.${o.tipo}.para`)}</span>
          <span className="tarjeta-t__sub tarjeta-t__alcance">{textoAlcance(o.alcance, ctx)}</span>
        </Enlace>
      ))}
    </>
  );
}

export function JuegoProyectable({ cartilla, etiqueta, tema, id }: { cartilla: string; etiqueta: string; tema: string; id: string }) {
  const juego = leerIdJuego(id);
  const menu = `/proyectar/${encodeURIComponent(tema)}`;
  const { ctx, error } = useContexto(cartilla, tema);
  // Los dibujos se traen de una vez: si el internet del colegio se cae a mitad del juego, no quedan cuadros vacíos.
  const alcance = juego?.alcance;
  useEffect(() => {
    if (!ctx || !alcance) return;
    traerDibujos(ctx.items[alcance].map((it) => rutaDibujo(base(), it.imagen)));
    void document.fonts?.load("24px 'Didact Gothic'");
  }, [ctx, alcance]);
  const marcoBase = { atras: { ruta: menu, etiqueta: 'Menú del tema' } };
  if (error) return <Telon titulo={etiqueta} {...marcoBase}><SinRed /></Telon>;
  if (!ctx) return <Telon titulo={etiqueta} {...marcoBase}><Cargando /></Telon>;
  const ofrecido = juego && ofertas(ctx).some((o) => o.tipo === juego.tipo && o.alcance === juego.alcance);
  if (!juego || !ofrecido) return <SinMaterial ctx={ctx} menu={menu} etiqueta={etiqueta} />;
  if (juego.cartones) return <CartonesBingo ctx={ctx} alcance={juego.alcance} menu={`${menu}/juego-bingo${sufijoAlcance(juego.alcance)}`} />;
  const marco = { titulo: tj(`juegos.${juego.tipo}.titulo`), sub: [etiqueta, ctx.tema.nombre].join(' · '), ...marcoBase };
  const props = { ctx, alcance: juego.alcance, marco, menu };
  switch (juego.tipo) {
    case 'ruleta':
      return <Ruleta {...props} />;
    case 'bingo':
      return <Bingo {...props} />;
    case 'memoria':
      return <MemoriaGigante {...props} />;
    case 'intruso':
      return <Intruso {...props} />;
    case 'semaforo':
      return <Semaforo {...props} />;
    case 'secuencia':
      return <Secuencia {...props} />;
    default:
      return <SinMaterial ctx={ctx} menu={menu} etiqueta={etiqueta} />;
  }
}

function SinMaterial({ ctx, menu, etiqueta }: { ctx: Contexto; menu: string; etiqueta: string }) {
  return (
    <Telon titulo={etiqueta} sub={ctx.tema.nombre} atras={{ ruta: menu, etiqueta: 'Menú del tema' }}>
      <main className="telon__cuerpo">
        <Hueco titulo={tj('sinMaterial')}>
          <div>
            <Boton ruta={menu}>{tj('volver')}</Boton>
          </div>
        </Hueco>
      </main>
    </Telon>
  );
}
