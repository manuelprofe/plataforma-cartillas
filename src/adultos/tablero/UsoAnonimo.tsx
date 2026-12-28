// Uso de las herramientas del docente (/plataforma/uso): solo conteos sumados que no identifican a nadie
// (migración 031). Cada cifra dice qué significa y qué decisión ayuda a tomar. Las cifras menores de 5 no se
// muestran («menos de 5»), y sin datos no se inventa nada.
import { VistasTablero } from './TableroDueno';
import { useState, type ReactNode } from 'react';
import { Boton, Encabezado, Panel, Vacio } from '../base';
import { Cargado, useCarga, useTitulo } from '../comun';
import { listarCartillas, nombreCartilla } from '../datos';
import { Barras, type Dato } from './graficos';
import { USO_ANONIMO_ACTIVO } from '../../uso/config';
import { leerResumenUso, type FilaUso } from '../../uso/leer';

const fmt = (n: number) => n.toLocaleString('es-CO');
const MENOS = 'menos de 5';
const REGLAS: Record<string, string> = {
  faltan_dibujos: 'Faltan dibujos',
  ahorrar_tinta: 'Ahorrar tinta',
  dos_por_hoja: 'Dos fichas por hoja',
  numeros_nuevos: 'Números nuevos',
  copia_apoyo: 'Copia de apoyo',
};

type Valor = { v: number } | { oculto: true };
/** Suma las filas de un evento que cumplen el filtro: 0 si no hay filas, «oculto» si alguna es menor de 5. */
function suma(filas: FilaUso[], evento: string, f: (x: FilaUso) => boolean = () => true): Valor {
  const sel = filas.filter((x) => x.evento === evento && f(x));
  if (sel.some((x) => x.oculto)) return { oculto: true };
  return { v: sel.reduce((a, x) => a + (x.total ?? 0), 0) };
}
const texto = (x: Valor) => ('oculto' in x ? MENOS : fmt(x.v));
const num = (x: Valor) => ('oculto' in x ? 0 : x.v);
const pct = (a: Valor, de: Valor) => ('oculto' in a || 'oculto' in de || de.v === 0 ? null : Math.round((a.v / de.v) * 100));

function Indicador({ titulo, significa, decision, children }: { titulo: string; significa: string; decision: string; children: ReactNode }) {
  return (
    <Panel titulo={titulo}>
      <p className="meta"><strong>Qué significa:</strong> {significa}</p>
      <p className="meta"><strong>Qué decisión ayuda a tomar:</strong> {decision}</p>
      {children}
    </Panel>
  );
}
const Sin = ({ t = 'Todavía no hay conteos de esto en el período.' }: { t?: string }) => <p className="meta" data-vacio="">{t}</p>;

function ranking(filas: FilaUso[], evento: string, etiqueta: (x: FilaUso) => string): Dato[] {
  return filas.filter((x) => x.evento === evento).map((x) => ({ etiqueta: etiqueta(x), nombre: etiqueta(x), valor: x.total ?? 0, texto: x.total === null ? MENOS : fmt(x.total) })).slice(0, 12);
}

interface Datos { filas: FilaUso[]; titulos: Record<string, string>; falta031?: boolean }

async function leer(dias: number): Promise<Datos> {
  const titulos: Record<string, string> = {};
  try {
    for (const c of await listarCartillas()) titulos[c.id] = nombreCartilla(c);
  } catch { /* se muestra el código de la cartilla */ }
  try {
    return { filas: await leerResumenUso(dias), titulos };
  } catch (e) {
    if ((e as { status?: number }).status === 404) return { filas: [], titulos, falta031: true };
    throw e;
  }
}

export function UsoAnonimo() {
  useTitulo('Uso de las herramientas');
  const [dias, setDias] = useState(30);
  const carga = useCarga(() => leer(dias), `uso-${dias}`);
  return (
    <div className="tablero">
      <div className="cabeza-pagina">
        <Encabezado titulo="Uso de las herramientas" meta="Conteos sumados que no identifican a nadie" />
        <div className="no-imprimir" role="group" aria-label="Período">
          {[7, 30, 90].map((d) => (
            <Boton key={d} variante={dias === d ? 'primario' : 'secundario'} onClick={() => setDias(d)}>{d} días</Boton>
          ))}
        </div>
      </div>
      <VistasTablero activa="uso" />
      <Cargado carga={carga}>
        {({ filas, titulos, falta031 }) => {
          if (falta031)
            return <Panel><Vacio titulo="Los conteos todavía no están encendidos" texto="Aquí empezarán a verse cuando se active el conteo y la política de privacidad publique el párrafo de estadísticas." /></Panel>;
          if (!filas.length)
            return (
              <Panel>
                <Vacio titulo="Todavía no hay conteos" texto={USO_ANONIMO_ACTIVO ? 'Cuando los docentes usen sus herramientas, aquí verá las cifras. No se muestra nada inventado.' : 'El conteo está apagado por ahora. Se enciende cuando la política de privacidad incluya el párrafo de estadísticas.'} />
              </Panel>
            );
          const cart = (id: string) => titulos[id] ?? id;
          const juegos = [...new Set(filas.filter((x) => x.evento === 'juego_abierto').map((x) => x.cartilla))].map((c) => {
            const b = suma(filas, 'juego_abierto', (x) => x.cartilla === c && x.opcion === 'base');
            const p = suma(filas, 'juego_abierto', (x) => x.cartilla === c && x.opcion === 'propio');
            return { c, b, p, t: num(b) + num(p) };
          }).sort((a, b) => b.t - a.t);
          const abiertas = suma(filas, 'ficha_embudo', (x) => x.opcion === 'abierta');
          const descargadas = suma(filas, 'ficha_embudo', (x) => x.opcion === 'descargada');
          const completadas = pct(descargadas, abiertas);
          const dsc = (o: string) => suma(filas, 'ficha_descarga', (x) => x.opcion === o);
          const totalDsc: Valor = ['ahorrar_tinta', 'dos_por_hoja', 'ambas', 'ninguna'].some((o) => 'oculto' in dsc(o)) ? { oculto: true } : { v: ['ahorrar_tinta', 'dos_por_hoja', 'ambas', 'ninguna'].reduce((a, o) => a + num(dsc(o)), 0) };
          const sin = suma(filas, 'lamina_uso', (x) => x.opcion === 'sin_internet');
          const con = suma(filas, 'lamina_uso', (x) => x.opcion === 'con_internet');
          const totalLam: Valor = 'oculto' in sin || 'oculto' in con ? { oculto: true } : { v: sin.v + con.v };
          const dibujos = ranking(filas, 'ficha_dibujos_faltantes', (x) => `${x.tema} · ${cart(x.cartilla)}`);
          const reglas = Object.keys(REGLAS).filter((r) => filas.some((x) => x.evento === 'sugerencia_regla' && x.tema === r));
          return (
            <>
              <Indicador titulo="Dibujos que faltan por tema" significa="Cuántas veces una ficha se armó sin dibujo para un tema." decision="En qué orden producir los dibujos nuevos: primero los temas de arriba.">
                {dibujos.length ? <Barras datos={dibujos} /> : <Sin />}
              </Indicador>
              <Indicador titulo="Demanda de juegos por cartilla" significa="Cuántas veces los docentes abrieron un juego de la cartilla (base) o uno que armaron ellos (propio)." decision="Cuál cartilla desarrollar primero; si «propio» pesa mucho en una cartilla, el material base de ese tema necesita ampliarse.">
                {juegos.length ? (
                  <Barras leyenda={['Juegos de la cartilla', 'Juegos armados por el docente']} datos={juegos.map((j) => ({ etiqueta: cart(j.c), nombre: cart(j.c), valor: num(j.b), resto: num(j.p), texto: `${texto(j.b)} + ${texto(j.p)}` }))} />
                ) : <Sin />}
              </Indicador>
              <Indicador titulo="Sugerencias aplicadas o ignoradas" significa="Qué porcentaje de veces el docente aceptó cada sugerencia de «Armar ficha»." decision="Una regla que se acepta menos del 15 % se ajusta o se retira.">
                {reglas.length ? (
                  <ul className="t-alertas">
                    {reglas.map((r) => {
                      const a = suma(filas, 'sugerencia_regla', (x) => x.tema === r && x.opcion === 'aplicar');
                      const i = suma(filas, 'sugerencia_regla', (x) => x.tema === r && x.opcion === 'ignorar');
                      const t: Valor = 'oculto' in a || 'oculto' in i ? { oculto: true } : { v: a.v + i.v };
                      const p = pct(a, t);
                      return <li key={r} className="t-alerta"><span className="t-alerta__titulo">{REGLAS[r]}: {p === null ? MENOS : `${p} % aplicada`}</span><span className="meta">Aplicó {texto(a)} · ignoró {texto(i)}</span></li>;
                    })}
                  </ul>
                ) : <Sin />}
              </Indicador>
              <Indicador titulo="Fichas abiertas frente a descargadas" significa="De las veces que se abrió «Armar ficha», cuántas terminaron en descarga." decision="Si muchas se abren y pocas se descargan, hay fricción en la pantalla y conviene simplificarla.">
                {filas.some((x) => x.evento === 'ficha_embudo') ? <p>Abiertas: <strong>{texto(abiertas)}</strong> · Descargadas: <strong>{texto(descargadas)}</strong>{completadas !== null && <> · Terminan en descarga: <strong>{completadas} %</strong></>}</p> : <Sin />}
              </Indicador>
              <Indicador titulo="Ahorro de tinta y dos fichas por hoja" significa="Qué porcentaje de las descargas usó el modo de ahorro de tinta, dos fichas por hoja, ambos o ninguno." decision="Base para contar cuánto papel y tinta ahorran los colegios (Fondo Emprender y propuestas a secretarías).">
                {filas.some((x) => x.evento === 'ficha_descarga') ? (
                  <ul className="t-alertas">
                    {([['ahorrar_tinta', 'Ahorrar tinta'], ['dos_por_hoja', 'Dos fichas por hoja'], ['ambas', 'Ambas'], ['ninguna', 'Ninguna']] as const).map(([o, e]) => {
                      const p = pct(dsc(o), totalDsc);
                      return <li key={o} className="t-alerta"><span className="t-alerta__titulo">{e}: {p === null ? MENOS : `${p} %`}</span><span className="meta">{texto(dsc(o))} descargas</span></li>;
                    })}
                  </ul>
                ) : <Sin />}
              </Indicador>
              <Indicador titulo="Láminas sin internet" significa="Cuántas veces se proyectó una lámina sin conexión, frente al total." decision="Cuánto pesa el uso sin internet en las aulas, para decidir si hay que reforzar el modo sin conexión.">
                {filas.some((x) => x.evento === 'lamina_uso') ? <p>Sin internet: <strong>{texto(sin)}</strong> de <strong>{texto(totalLam)}</strong>{pct(sin, totalLam) !== null && <> ({pct(sin, totalLam)} %)</>}</p> : <Sin />}
              </Indicador>
              <p className="t-nota">Aquí solo hay conteos sumados por día, sin usuario, colegio, grupo, niño ni aparato. Las cifras menores de 5 no se muestran, porque con pocos docentes un conteo pequeño podría señalar a alguien. No se mide la retención de docentes, porque exigiría seguir a cada persona.</p>
            </>
          );
        }}
      </Cargado>
    </div>
  );
}
