// Cartones del bingo para imprimir: 4 por hoja, 3×3, solo en líneas finas y con los dibujos en gris para gastar poca tinta.
// Cada cartón lleva la firma en gris al pie, porque se recortan. Usa las mismas palabras que la balotera.
import { useMemo, useState } from 'react';
import { Enlace } from '../../adultos/base';
import { Icono } from '../../adultos/Icono';
import { rutaCartilla } from '../../cartillas';
import { barajar, bingoItems, type Alcance, type Contexto, type Item } from './datos';
import { tj } from './Escena';
import { rutaDibujo } from '../../dibujoColor';

const huella = (c: Item[]) => c.map((i) => i.clave).sort().join('|');

/** `n` cartones distintos hasta donde las palabras lo permiten. */
export function armarCartones(pool: Item[], n: number): Item[][] {
  const vistos = new Set<string>();
  const res: Item[][] = [];
  for (let intento = 0; res.length < n && intento < n * 20; intento++) {
    const c = barajar(pool).slice(0, 9);
    const h = huella(c) + (pool.length <= 9 ? res.length : '');
    if (pool.length > 9 && vistos.has(huella(c))) continue;
    vistos.add(h);
    res.push(c);
  }
  return res;
}

export function CartonesBingo({ ctx, alcance, menu }: { ctx: Contexto; alcance: Alcance; menu: string }) {
  const raiz = rutaCartilla(ctx.cartilla);
  const [hojas, setHojas] = useState(2);
  const pool = useMemo(() => bingoItems(ctx, alcance), [ctx, alcance]);
  const cartones = useMemo(() => armarCartones(pool, hojas * 4), [pool, hojas]);
  const nombre =
    alcance === 'tema'
      ? ctx.temas.length > 1
        ? `${ctx.materia} · ${tj('nTemas', { n: ctx.temas.length })}`
        : ctx.tema.nombre
      : `${ctx.materia} · ${ctx.pensum?.gradoNombre ?? ''} · ${tj('bingo.periodo', { n: ctx.periodo ?? '' })}`;
  return (
    <div className="cartones">
      <header className="cartones__barra">
        <Enlace ruta={menu} className="boton boton--secundario">
          <Icono nombre="anterior" />
          {tj('bingo.volver')}
        </Enlace>
        <label className="cartones__hojas">
          {tj('bingo.hojas')}
          <select value={hojas} onChange={(e) => setHojas(Number(e.target.value))}>
            {[1, 2, 3, 4, 5, 6, 8].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>
        <span className="meta">{tj('bingo.cuatroPorHoja')}</span>
        <button type="button" className="boton boton--primario" onClick={() => window.print()}>
          <Icono nombre="imprimir" />
          {tj('bingo.imprimir')}
        </button>
      </header>
      <div className="cartones__hojas">
        {Array.from({ length: hojas }, (_, h) => (
          <section className="cartones__hoja" key={h}>
            {cartones.slice(h * 4, h * 4 + 4).map((c, k) => (
              <article className="carton" key={k}>
                <h2 className="carton__titulo">{tj('bingo.tituloCarton')} · {nombre}</h2>
                <ul className="carton__rejilla">
                  {c.map((it) => (
                    <li key={it.clave}>
                      <img src={rutaDibujo(raiz, it.imagen)} alt="" />
                      <span>{it.texto}</span>
                    </li>
                  ))}
                </ul>
                <img className="carton__firma" src="/marca/firma/firma-gris.png" alt="" width="962" height="184" />
              </article>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
