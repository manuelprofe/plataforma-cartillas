// Las evaluaciones de cada tema («El reto») se pueden contestar y no regalan la respuesta:
// las opciones se distinguen tal como las ve el niño, la pregunta no dice cuál es, la correcta no cae siempre en el
// mismo puesto, la clave del docente coincide y no falta ninguna imagen.
// Uso: `node scripts/pruebas/evaluaciones.mjs [cartilla]` (sin navegador).
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const color = JSON.parse(readFileSync('src/dibujosColor.json', 'utf8'));
const linea = JSON.parse(readFileSync('src/materiales/dibujosPropios.json', 'utf8'));
const fallos = [];
const falla = (donde, que) => fallos.push(`${donde}: ${que}`);
const llano = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const contiene = (texto, parte) => new RegExp(`(^|[^\\p{L}\\p{N}])${parte.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\p{L}\\p{N}])`, 'u').test(texto);
const nombre = (src) => /^iconos\/(.+)\.svg$/.exec(src ?? '')?.[1] ?? src;
let preguntas = 0;
let temas = 0;

for (const c of readdirSync('public/cartillas').sort()) {
  const carpeta = `public/cartillas/${c}/materiales`;
  if (!existsSync(carpeta) || (process.argv[2] && process.argv[2] !== c)) continue;
  const ingles = c.startsWith('ingles');
  const lector = Number(c.at(-1)) >= 2 && !ingles;
  for (const a of readdirSync(carpeta).filter((x) => x.endsWith('.json') && x !== 'indice.json')) {
    for (const m of JSON.parse(readFileSync(`${carpeta}/${a}`, 'utf8')).materiales ?? []) {
      if (m.tipo !== 'prueba') continue;
      const items = m.bloques.filter((b) => b.tipo === 'item-prueba');
      temas++;
      const puestos = items.map((b) => b.respuesta);
      if (Math.max(...puestos.map((p) => puestos.filter((q) => q === p).length)) > items.length / 2) falla(`${c}/${m.tema}`, `la respuesta cae casi siempre en el mismo puesto (${puestos.join(', ')})`);
      const clave = m.bloques.find((b) => b.tipo === 'clave')?.texto ?? '';
      if (puestos.length === 6 && puestos.slice(0, 3).join() === puestos.slice(3).join()) falla(`${c}/${m.tema}`, `el orden de las respuestas se repite y se adivina (${puestos.join(', ')})`);
      if (!clave.startsWith(`${puestos.join(', ')}.`)) falla(`${c}/${m.tema}`, `la clave no coincide: ${clave.slice(0, 24)}`);
      for (const b of items) {
        preguntas++;
        const d = `${c}/${m.tema}/${b.numero}`;
        const buena = b.opciones[b.respuesta - 1];
        if (!buena) { falla(d, 'la respuesta no existe'); continue; }
        const texto = (o) => o.texto ?? o.palabra;
        const escrito = b.ver === 'texto' || b.ver === 'ambos';
        // En pantalla van los dibujos a color y en papel los de línea: no se deben repetir en ninguna de las dos.
        for (const [donde, mapa] of [['pantalla', color], ['papel', linea]]) {
          const vista = b.opciones.map((o) => (b.ver === 'texto' ? '' : `${mapa[nombre(o.imagen)] ?? o.imagen}|${o.apoyo ?? ''}|${o.cantidad ?? ''}`) + (escrito ? `|${texto(o)}` : ''));
          if (new Set(vista).size < vista.length) falla(d, `dos opciones se ven iguales en ${donde}`);
        }
        if (escrito && new Set(b.opciones.map(texto)).size < b.opciones.length) falla(d, 'dos opciones dicen lo mismo');
        for (const o of b.opciones) if (b.ver !== 'texto' && !(color[nombre(o.imagen)] && linea[nombre(o.imagen)]) && !existsSync(`public/cartillas/${c}/${o.imagen}`)) falla(d, `falta la imagen ${o.imagen}`);
        if (lector && !b.ver) falla(d, 'no dice qué se ve escrito');
        // Lo que va entre comillas es el texto que se lee: buscar ahí la respuesta sí es comprender.
        const objetivo = llano(b.objetivo.replace(/«[^»]*»|"[^"]*"/g, '«»'));
        const dichas = b.opciones.filter((o) => contiene(objetivo, llano(texto(o)))).length;
        if (!ingles && escrito && dichas === 1 && contiene(objetivo, llano(texto(buena)))) falla(d, `la pregunta dice la respuesta: ${b.objetivo}`);
        if (!ingles && new RegExp(`[:,] (el |la |los |las |de |una? )*${llano(buena.palabra).replace(/[^\p{L}\p{N} ]/gu, '.')}$`, 'u').test(objetivo)) falla(d, `la pregunta termina con la respuesta: ${b.objetivo}`);
        if (b.leer && contiene(objetivo, llano(b.leer))) falla(d, 'la palabra que hay que leer también se dice');
        if (/\*\*|\[|\]/.test(b.objetivo)) falla(d, `quedaron marcas en la pregunta: ${b.objetivo}`);
        if (ingles) {
          if (b.audio.startsWith('tts:') && !(b.audio.startsWith('tts:en-US:') && b.objetivo.includes(b.audio.slice(10)))) falla(d, `el inglés no suena en inglés: ${b.audio}`);
        } else if (b.audio !== `tts:es-CO:${b.objetivo}`) falla(d, `se oye algo distinto de lo escrito: ${b.audio}`);
      }
    }
  }
}
console.log(fallos.length ? `${fallos.slice(0, 60).join('\n')}\n${fallos.length} fallos` : 'Todo bien', `(${temas} evaluaciones, ${preguntas} preguntas)`);
process.exit(fallos.length ? 1 : 0);
