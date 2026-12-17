// Láminas y fichas listas para imprimir (diseñadas en Canva): se filtran por materia y se imprimen con un toque.
import { useState } from 'react';
import { Boton, Encabezado, Panel, Vacio } from './base';
import { Cargado, useCarga, useTitulo } from './comun';
import { useCartillaMateriales } from '../materiales/datos';
import './biblioteca.css';

interface ItemLamina {
  id: string;
  titulo: string;
  materia: string;
  tipo: 'lamina' | 'ficha';
  imagen: string;
  detalle?: string;
}

const URL_LAMINAS = `${import.meta.env.BASE_URL}biblioteca/laminas.json`;
const base = import.meta.env.BASE_URL;

const pedirLaminas = () =>
  fetch(URL_LAMINAS).then((r) => {
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json() as Promise<{ items: ItemLamina[] }>;
  });

function imprimirImagen(url: string, titulo: string) {
  const w = window.open('', '_blank');
  if (!w) return;
  w.document.write(
    `<!doctype html><title>${titulo.replace(/</g, '')}</title><style>@page{margin:0}body{margin:0}img{width:100%;height:auto;display:block}</style><img src="${url}" onload="setTimeout(()=>{print()},200)">`,
  );
  w.document.close();
}

export function PaginaLaminas() {
  useTitulo('Láminas y fichas listas');
  const carga = useCarga(pedirLaminas, 'bib-laminas');
  const cartilla = useCartillaMateriales();
  const deLaCartilla = ({ matematicas: 'Matemáticas', espanol: 'Español', ingles: 'Inglés', artistica: 'Artística' } as Record<string, string>)[cartilla.split('-')[0]] ?? 'Todas';
  const [materia, setMateria] = useState<string>(deLaCartilla);
  return (
    <>
      <Encabezado titulo="Láminas y fichas listas" meta="Para imprimir o proyectar, diseñadas para el aula" volver={{ ruta: '/docente/biblioteca', etiqueta: 'Biblioteca' }} />
      <Cargado carga={carga}>
        {(d) => {
          const materias = ['Todas', ...new Set(d.items.map((i) => i.materia))];
          const items = d.items.filter((i) => materia === 'Todas' || i.materia === materia);
          return (
            <>
              <div className="armar-opciones" role="group" aria-label="Materia">
                {materias.map((m) => (
                  <button key={m} type="button" className="boton boton--secundario" aria-pressed={materia === m} onClick={() => setMateria(m)}>
                    {m}
                  </button>
                ))}
              </div>
              {items.length === 0 ? (
                <Panel>
                  <Vacio texto="Todavía no hay láminas ni fichas para esta materia." />
                </Panel>
              ) : (
                <div className="bib-temas">
                  {items.map((i) => (
                    <article key={i.id} className="bib-tema">
                      <a href={base + i.imagen} target="_blank" rel="noopener" aria-label={`Abrir ${i.titulo} en grande`}>
                        <img src={base + i.imagen} alt={i.titulo} loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: 8, border: '1px solid var(--a-linea)' }} />
                      </a>
                      <h3 style={{ marginTop: 'var(--e-3)' }}>{i.titulo}</h3>
                      <p className="meta">{i.materia} · {i.tipo === 'lamina' ? 'Lámina' : 'Ficha de trabajo'}</p>
                      {i.detalle && <p className="sec">{i.detalle}</p>}
                      <Boton variante="primario" icono="imprimir" onClick={() => imprimirImagen(base + i.imagen, i.titulo)}>
                        Imprimir
                      </Boton>
                    </article>
                  ))}
                </div>
              )}
            </>
          );
        }}
      </Cargado>
    </>
  );
}
