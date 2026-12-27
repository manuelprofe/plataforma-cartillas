// "Descargar en Excel" de los tableros: arma un .xlsx de verdad (varias hojas) sin librería.
// Lee lo que el tablero ya muestra en pantalla: las cifras grandes van a la hoja "Resumen", cada
// gráfico de barras o columnas a una hoja con su título, y cada tabla a otra. Así el archivo tiene
// siempre las mismas cifras que se ven y sirve de respaldo para los gráficos históricos.

type Celda = string | number;
export interface Hoja {
  nombre: string;
  filas: Celda[][];
}

// ---------------------------------------------------------------- Leer el tablero

const limpio = (t: string | null | undefined) => (t ?? '').replace(/\s+/g, ' ').trim();

/** "1.234" → 1234, "45 %" → 45, "3,5" → 3.5; lo demás queda como texto. */
function valor(t: string): Celda {
  const s = limpio(t).replace(/\s*%$/, '');
  if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) return Number(s.replace(/\./g, ''));
  if (/^-?\d+(,\d+)?$/.test(s)) return Number(s.replace(',', '.'));
  return limpio(t);
}

function hojasDe(raiz: HTMLElement): Hoja[] {
  const hojas: Hoja[] = [];
  const cifras = [...raiz.querySelectorAll<HTMLElement>('.t-cifra')].map((c) => {
    const v = c.querySelector('.t-cifra__valor');
    const de = limpio(c.querySelector('.t-cifra__de')?.textContent);
    const solo = limpio(v?.textContent).replace(de, '').trim();
    return [limpio(c.querySelector('.t-cifra__etiqueta')?.textContent), valor(solo), de, limpio(c.querySelector('.meta')?.textContent)];
  });
  if (cifras.length) hojas.push({ nombre: 'Resumen', filas: [['Cifra', 'Valor', 'De', 'Nota'], ...cifras] });

  raiz.querySelectorAll<HTMLElement>('.panel').forEach((panel, i) => {
    const titulo = limpio(panel.querySelector('.panel__cabeza h2')?.textContent) || `Tabla ${i + 1}`;
    const nota = limpio(panel.querySelector('.panel__cabeza .fila__fin')?.textContent);
    panel.querySelectorAll<HTMLElement>('.t-barras').forEach((b) => {
      const filas = [...b.querySelectorAll('.t-barra')].map((li) => [limpio(li.querySelector('.t-barra__etiqueta')?.textContent), valor(limpio(li.querySelector('.t-barra__texto')?.textContent))]);
      if (filas.length) hojas.push({ nombre: titulo, filas: [[nota || titulo, 'Valor'], ...filas] });
    });
    panel.querySelectorAll<HTMLElement>('.t-columnas').forEach((c) => {
      const filas = [...c.querySelectorAll('li')].map((li) => {
        const [nombre, ...resto] = (li.getAttribute('title') ?? '').split(': ');
        return [limpio(nombre), valor(resto.join(': '))];
      });
      if (filas.length) hojas.push({ nombre: titulo, filas: [['Semana', 'Valor'], ...filas] });
    });
    panel.querySelectorAll<HTMLTableElement>('table').forEach((tabla) => {
      const filas = [...tabla.rows].map((r, k) => [...r.cells].map((c) => (k === 0 ? limpio(c.textContent) : valor(c.textContent ?? ''))));
      if (filas.length) hojas.push({ nombre: titulo, filas });
    });
  });
  return hojas;
}

// ---------------------------------------------------------------- Escribir el .xlsx

const xml = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const columna = (n: number): string => (n < 26 ? String.fromCharCode(65 + n) : columna(Math.floor(n / 26) - 1) + columna(n % 26));

function hojaXml(h: Hoja): string {
  const filas = h.filas
    .map((f, r) => {
      const celdas = f
        .map((c, k) => {
          const ref = `${columna(k)}${r + 1}`;
          const estilo = r === 0 ? ' s="1"' : '';
          if (typeof c === 'number') return `<c r="${ref}"${estilo}><v>${c}</v></c>`;
          return c ? `<c r="${ref}" t="inlineStr"${estilo}><is><t xml:space="preserve">${xml(c)}</t></is></c>` : '';
        })
        .join('');
      return `<row r="${r + 1}">${celdas}</row>`;
    })
    .join('');
  const ancho = Math.max(1, ...h.filas.map((f) => f.length));
  const cols = Array.from({ length: ancho }, (_, k) => `<col min="${k + 1}" max="${k + 1}" width="${k === 0 ? 34 : 16}" customWidth="1"/>`).join('');
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${cols}</cols><sheetData>${filas}</sheetData></worksheet>`;
}

/** Nombres de hoja: máximo 31 letras, sin []:*?/\ y sin repetir. */
function nombresHoja(hojas: Hoja[]): string[] {
  const vistos = new Set<string>();
  return hojas.map((h) => {
    const base = h.nombre.replace(/[[\]:*?/\\]/g, ' ').slice(0, 28).trim() || 'Hoja';
    let n = base;
    for (let i = 2; vistos.has(n.toLowerCase()); i++) n = `${base} ${i}`;
    vistos.add(n.toLowerCase());
    return n;
  });
}

function archivosXlsx(hojas: Hoja[]): [string, string][] {
  const nombres = nombresHoja(hojas);
  const tipos = hojas.map((_, i) => `<Override PartName="/xl/worksheets/hoja${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('');
  return [
    ['[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${tipos}</Types>`],
    ['_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${nombres.map((n, i) => `<sheet name="${xml(n)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>`],
    ['xl/_rels/workbook.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${hojas.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/hoja${i + 1}.xml"/>`).join('')}<Relationship Id="rId${hojas.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
    ['xl/styles.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="2"><xf xfId="0"/><xf xfId="0" fontId="1" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`],
    ...hojas.map((h, i): [string, string] => [`xl/worksheets/hoja${i + 1}.xml`, hojaXml(h)]),
  ];
}

// Zip sin comprimir (método "store"): Excel lo abre igual y no hace falta librería.
const TABLA_CRC = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(b: Uint8Array): number {
  let c = 0xffffffff;
  for (const x of b) c = TABLA_CRC[(c ^ x) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

export function zip(archivos: [string, string][]): Blob {
  const cod = new TextEncoder();
  const partes: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let desp = 0;
  for (const [nombre, texto] of archivos) {
    const n = cod.encode(nombre);
    const d = cod.encode(texto);
    const crc = crc32(d);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, 0x0800, true); // nombres en UTF-8
    local.setUint32(14, crc, true);
    local.setUint32(18, d.length, true);
    local.setUint32(22, d.length, true);
    local.setUint16(26, n.length, true);
    partes.push(new Uint8Array(local.buffer), n, d);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true);
    c.setUint16(4, 20, true);
    c.setUint16(6, 20, true);
    c.setUint16(8, 0x0800, true);
    c.setUint32(16, crc, true);
    c.setUint32(20, d.length, true);
    c.setUint32(24, d.length, true);
    c.setUint16(28, n.length, true);
    c.setUint32(42, desp, true);
    central.push(new Uint8Array(c.buffer), n);
    desp += 30 + n.length + d.length;
  }
  const tam = central.reduce((s, p) => s + p.length, 0);
  const fin = new DataView(new ArrayBuffer(22));
  fin.setUint32(0, 0x06054b50, true);
  fin.setUint16(8, archivos.length, true);
  fin.setUint16(10, archivos.length, true);
  fin.setUint32(12, tam, true);
  fin.setUint32(16, desp, true);
  return new Blob([...partes, ...central, new Uint8Array(fin.buffer)] as BlobPart[], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}

/** Descarga en Excel lo que muestra el tablero que contiene `desde` (o el primero de la página). */
export function descargarTablero(nombre: string, desde?: Element | null) {
  const raiz = (desde?.closest('.tablero') ?? document.querySelector('.tablero')) as HTMLElement | null;
  if (!raiz) return;
  descargarHojas(nombre, hojasDe(raiz));
}

/** Descarga un .xlsx con las hojas que se le pasan. */
export function descargarHojas(nombre: string, hojas: Hoja[]) {
  if (!hojas.length) return;
  const fecha = new Date().toLocaleDateString('sv-SE');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(zip(archivosXlsx(hojas)));
  a.download = `${nombre} ${fecha}.xlsx`;
  document.body.append(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
