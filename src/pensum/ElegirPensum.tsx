// Materia y grado: dos filas de botones que eligen la cartilla del catálogo. Lo usan el armador y
// el pensum de la Biblioteca; el docente puede ver cualquier materia y grado, no solo los suyos.
import type { EntradaCatalogo } from './datos';
import { MATERIAS } from './datos';
import { EstantePortadas, PortadaCartilla } from '../adultos/PortadaCartilla';
import '../armador/armador.css';

const COLOR_GRADO = ['#e0457b', '#12a594', '#e2b100', '#2fa84f', '#1a8fd1', '#7c4dd6'];

function clave(m: string): string {
  return m === 'Matemáticas' ? 'matematicas' : m === 'Español' ? 'espanol' : m === 'Inglés' ? 'ingles' : 'artistica';
}

export function ElegirPensum({ catalogo, valor, elegir, compacto }: { catalogo: EntradaCatalogo[]; valor: string; elegir: (id: string) => void; compacto?: boolean }) {
  const actual = catalogo.find((c) => c.id === valor) ?? catalogo[0];
  const materias = MATERIAS.filter((m) => catalogo.some((c) => c.materia === m));
  const grados = catalogo.filter((c) => c.materia === actual?.materia).sort((a, b) => a.grado - b.grado);
  const ir = (materia: string, grado: number) => {
    const c = catalogo.find((x) => x.materia === materia && x.grado === grado) ?? catalogo.find((x) => x.materia === materia);
    if (c) elegir(c.id);
  };
  if (!actual) return null;
  if (compacto) {
    // Versión angosta (armador de fichas): materia y grado en dos filas de fichas pequeñas, sin portadas.
    return (
      <div className="elegir-pensum elegir-pensum--compacto">
        <div className="elegir-compacto__fila" role="group" aria-label="Materia">
          {materias.map((m) => (
            <button key={m} type="button" className="elegir-compacto__materia" data-materia={clave(m)} aria-pressed={actual.materia === m} onClick={() => ir(m, actual.grado)}>
              {m}
            </button>
          ))}
        </div>
        <div className="elegir-compacto__fila" role="group" aria-label="Grado">
          {grados.map((c) => (
            <button
              key={c.id}
              type="button"
              className="elegir-compacto__grado"
              style={{ ['--grado-color' as string]: COLOR_GRADO[Math.min(5, Math.max(0, c.grado))] }}
              aria-pressed={actual.id === c.id}
              aria-label={c.grado === 0 ? 'Transición' : `Grado ${c.grado}`}
              onClick={() => elegir(c.id)}
            >
              {c.grado === 0 ? 'Transición' : `${c.grado}.°`}
            </button>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="elegir-pensum">
      <div className="armar-opciones" role="group" aria-label="Materia">
        {materias.map((m) => (
          <button key={m} type="button" className="boton boton--secundario" aria-pressed={actual.materia === m} onClick={() => ir(m, actual.grado)}>
            {m}
          </button>
        ))}
      </div>
      <EstantePortadas>
        {grados.map((c) => (
          <PortadaCartilla key={c.id} datos={c} activa={actual.id === c.id} alTocar={() => elegir(c.id)} />
        ))}
      </EstantePortadas>
    </div>
  );
}
