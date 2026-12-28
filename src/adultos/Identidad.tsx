// Identidad del colegio en sus impresos: escudo y dos colores. La usan el dueño (ficha del
// colegio) y el coordinador (Cuenta). El escudo se achica en el navegador a un PNG de 240 px como
// máximo, para que quepa en la base y en el Word que se descarga. El modo estudiante no la usa.
import { useEffect, useState, type ChangeEvent } from 'react';
import { Boton, Panel } from './base';
import { traerColores } from './apariencia';
import { textoAccion } from './comun';
import { guardarIdentidad, identidadColegio } from './docente';

export const COLOR_1 = '#2a1458';
export const COLOR_2 = '#f5c542';
const LARGO_MAXIMO = 200000;

/** Blanco o tinta (#182236) sobre un color de fondo, usando luminancia relativa WCAG AA. */
export function tintaSobre(c: string): string {
  const hex = c.replace('#', '');
  if (!/^[0-9a-f]{6}$/i.test(hex)) return '#ffffff';
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const lin = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const lum = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  const cBlanco = (1.0 + 0.05) / (lum + 0.05);
  const cTinta = (lum + 0.05) / (0.0168 + 0.05);
  return cTinta > cBlanco ? '#182236' : '#ffffff';
}


/** Lee la imagen elegida y la devuelve como PNG pequeño (data URL). */
async function achicar(archivo: File): Promise<string> {
  const url = URL.createObjectURL(archivo);
  try {
    const img = await new Promise<HTMLImageElement>((ok, mal) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = () => mal(new Error('imagen'));
      i.src = url;
    });
    for (const lado of [240, 180, 120]) {
      const k = Math.min(1, lado / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.naturalWidth * k));
      c.height = Math.max(1, Math.round(img.naturalHeight * k));
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
      const png = c.toDataURL('image/png');
      if (png.length <= LARGO_MAXIMO) return png;
    }
    throw new Error('grande');
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Franja de encabezado institucional: escudo, nombre y dos colores propios del colegio (solo encabezado e impresión). */
export function MuestraEncabezado({
  nombre,
  escudo,
  color1,
  color2,
  subtitulo = 'Planeador de clase',
}: {
  nombre: string;
  escudo: string | null;
  color1: string;
  color2: string;
  subtitulo?: string;
}) {
  const tinta = tintaSobre(color1);
  return (
    <div
      className="identidad-muestra franja-escuela"
      style={{ background: color1, color: tinta, borderBottomColor: color2 }}
      aria-label="Así sale el encabezado de las planeaciones"
    >
      <span className="franja-escuela__escudo">
        {escudo ? <img src={escudo} alt="" /> : <span className="identidad-muestra__hueco">Escudo</span>}
      </span>
      <div className="franja-escuela__texto">
        <strong style={{ color: tinta }}>{nombre}</strong>
        <span style={{ color: tinta }}>{subtitulo}</span>
      </div>
    </div>
  );
}

/** Encabezado de la Zona Colegio: muestra el escudo y los dos colores propios del colegio solo aquí y en lo impreso. */
export function EncabezadoColegio({ colegioId }: { colegioId: string | null }) {
  const [datos, setDatos] = useState<{ nombre: string; escudo: string | null; color_1: string | null; color_2: string | null } | null>(null);
  useEffect(() => {
    if (!colegioId) return;
    let vigente = true;
    identidadColegio(colegioId)
      .then((d) => {
        if (vigente && d) setDatos(d);
      })
      .catch(() => {});
    return () => {
      vigente = false;
    };
  }, [colegioId]);
  if (!datos) return null;
  return (
    <MuestraEncabezado
      nombre={datos.nombre}
      escudo={datos.escudo}
      color1={datos.color_1 ?? COLOR_1}
      color2={datos.color_2 ?? COLOR_2}
      subtitulo="Zona Colegio"
    />
  );
}

export function IdentidadColegio({ colegioId, sinRed, propio = false }: { colegioId: string; sinRed: boolean; propio?: boolean }) {
  const [nombre, setNombre] = useState('');
  const [escudo, setEscudo] = useState<string | null>(null);
  const [color1, setColor1] = useState(COLOR_1);
  const [color2, setColor2] = useState(COLOR_2);
  const [estado, setEstado] = useState<{ tipo: 'error' | 'ok'; texto: string }>();
  const [ocupado, setOcupado] = useState(false);

  useEffect(() => {
    let vigente = true;
    identidadColegio(colegioId, true)
      .then((d) => {
        if (!vigente || !d) return;
        setNombre(d.nombre);
        setEscudo(d.escudo);
        setColor1(d.color_1 ?? COLOR_1);
        setColor2(d.color_2 ?? COLOR_2);
      })
      .catch(() => {});
    return () => {
      vigente = false;
    };
  }, [colegioId]);

  const elegir = async (e: ChangeEvent<HTMLInputElement>) => {
    const archivo = e.target.files?.[0];
    e.target.value = '';
    if (!archivo) return;
    setEstado(undefined);
    try {
      setEscudo(await achicar(archivo));
    } catch {
      setEstado({ tipo: 'error', texto: 'No se pudo leer esa imagen, así que pruebe con una foto o un PNG del escudo.' });
    }
  };

  const guardar = async () => {
    setOcupado(true);
    setEstado(undefined);
    try {
      await guardarIdentidad(colegioId, { escudo, color_1: color1, color_2: color2 });
      if (propio) traerColores(colegioId);
      setEstado({ tipo: 'ok', texto: 'Guardado, de modo que las planeaciones ya salen así.' });
    } catch (falla) {
      setEstado({ tipo: 'error', texto: textoAccion(falla) });
    } finally {
      setOcupado(false);
    }
  };

  return (
    <Panel titulo="Escudo y colores del colegio">
      <p className="sec">Salen en el encabezado de las planeaciones y hojas que imprimen o descargan sus docentes, pero los niños no los ven.</p>
      <MuestraEncabezado nombre={nombre || 'Nombre del colegio'} escudo={escudo} color1={color1} color2={color2} />
      <div className="identidad-campos">
        <label className="boton boton--secundario identidad-subir">
          {escudo ? 'Cambiar escudo' : 'Subir escudo'}
          <input type="file" accept="image/*" onChange={(e) => void elegir(e)} />
        </label>
        {escudo && (
          <Boton variante="texto" onClick={() => setEscudo(null)}>
            Quitar escudo
          </Boton>
        )}
        <label className="identidad-color">
          <input type="color" value={color1} onChange={(e) => setColor1(e.target.value)} />
          Color principal
        </label>
        <label className="identidad-color">
          <input type="color" value={color2} onChange={(e) => setColor2(e.target.value)} />
          Color de acento
        </label>
      </div>
      <Boton variante="primario" onClick={() => void guardar()} disabled={ocupado || sinRed}>
        {ocupado ? 'Guardando…' : 'Guardar escudo y colores'}
      </Boton>
      <p className={`mensaje${estado ? ` mensaje--${estado.tipo}` : ''}`} role="status">
        {estado?.texto}
      </p>
    </Panel>
  );
}
