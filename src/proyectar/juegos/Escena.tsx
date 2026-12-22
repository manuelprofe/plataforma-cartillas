// Piezas comunes de los juegos para proyectar: portada, cierre y firma de marca. La firma va pequeña en una esquina
// de la portada y del cierre, nunca durante la partida y sin tapar botones ni contenido.
import type { ReactNode } from 'react';
import { Enlace } from '../../adultos/base';
import { Icono } from '../../adultos/Icono';
import TEXTOS from './textos.json';
import type { Alcance, Contexto, TipoJuego } from './datos';

export const tj = (clave: string, datos: Record<string, string | number> = {}) =>
  clave.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown>)?.[k], TEXTOS as unknown as Record<string, unknown>)?.toString().replace(/\{(\w+)\}/g, (_, k: string) => String(datos[k] ?? '')) ?? clave;

export const Firma = () => <img className="jp__firma" src="/marca/firma/firma-color.png" alt="" width="120" height="23" draggable={false} />;

export const portadaDe = (tipo: TipoJuego) => `/marca/juegos/portadas/${tipo}.webp`;

export const textoAlcance = (a: Alcance, ctx: Contexto) => (a === 'tema' ? tj('alcance.tema') : tj('alcance.periodo', { n: ctx.periodo ?? '' }));

export function Portada({ tipo, alcance, ctx, alEmpezar, extra }: { tipo: TipoJuego; alcance: Alcance; ctx: Contexto; alEmpezar: () => void; extra?: ReactNode }) {
  return (
    <main className="jp jp--portada">
      <img className="jp__portada" src={portadaDe(tipo)} alt="" width="240" height="240" />
      <h2 className="jp__titulo">{tj(`juegos.${tipo}.nombre`)}</h2>
      <p className="jp__para">{tj(`juegos.${tipo}.para`)}</p>
      <p className="jp__alcance">{textoAlcance(alcance, ctx)}</p>
      {extra}
      <button type="button" className="jp__grande" onClick={alEmpezar} autoFocus>
        {tj('empezar')}
      </button>
      <Firma />
    </main>
  );
}

export function Cierre({ alRepetir, menu }: { alRepetir: () => void; menu: string }) {
  return (
    <main className="jp jp--portada" role="status">
      <h2 className="jp__titulo">{tj('cierreTitulo')}</h2>
      <p className="jp__para">{tj('cierreTexto')}</p>
      <div className="jp__fila">
        <button type="button" className="jp__grande" onClick={alRepetir}>
          <Icono nombre="reproducir" />
          {tj('otraVez')}
        </button>
        <Enlace ruta={menu} className="jp__grande jp__grande--claro">
          {tj('volver')}
        </Enlace>
      </div>
      <Firma />
    </main>
  );
}
