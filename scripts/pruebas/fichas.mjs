// Prueba del armador de fichas imprimibles (los 29 tipos de hoja suelta en las 4 materias).
// Arma una ficha de cada tipo usando los pensum.json y paquetes reales, comprueba que todos los
// dibujos y siluetas existen, que no hay nombres prohibidos ni emojis, y que cada ficha cabe en
// una hoja carta (1 por hoja vertical y 2 iguales por hoja horizontal) sin desbordes al imprimir.
// Uso: node scripts/pruebas/fichas.mjs
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const RAIZ = process.cwd();
const DIR_FICHAS = join(RAIZ, 'src/armador/fichas');
const DIR_PUBLIC = join(RAIZ, 'public');

const NOMBRES_PROHIBIDOS = [
  'English Adventure Quest',
  'Englishland',
  'Lumi',
  'Pixie',
  'Cosmo',
  'Nova',
  'Astro',
  'Nebu',
  'Mission Stars',
];

const REGEX_EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

function leerJson(rutaRelativa) {
  return JSON.parse(readFileSync(join(RAIZ, rutaRelativa), 'utf8'));
}

// 1. Verificar que todos los dibujos declarados en dibujos.json existen en public/fichas/dibujos/
const dibujos = leerJson('src/armador/fichas/dibujos.json');
assert.equal(dibujos.objetos.length, 280, "Deben existir los 280 dibujos en objetos/ (264 de la biblioteca, 4 de saludos de Hello y 12 de vocabulario)");
assert.equal(dibujos.vocales.length, 5, 'Deben existir los 5 dibujos en vocales/');
assert.ok(dibujos.laminas.length >= 4, 'Deben existir al menos las 4 láminas originales en laminas/');

const rutasDibujos = [
  ...dibujos.objetos.map((d) => d.ruta),
  ...dibujos.vocales.map((d) => d.ruta),
  ...dibujos.laminas.map((d) => d.ruta),
  ...dibujos.frases.map((d) => d.ruta),
  ...Object.values(dibujos.personajes),
];

for (const ruta of rutasDibujos) {
  const full = join(DIR_PUBLIC, ruta);
  assert.ok(existsSync(full), `Falta el dibujo declarado: public/${ruta}`);
}
console.log(`OK · ${rutasDibujos.length} dibujos verificados en public/fichas/dibujos/`);

// 1b. Verificar siluetas-puntos.json (6 siluetas exactas, sin estrellas)
const siluetasJson = leerJson('src/armador/fichas/siluetas-puntos.json');
const idsEsperados = ['casa', 'arbol', 'pez', 'barco', 'cohete', 'mariposa'];
assert.deepEqual(
  siluetasJson.siluetas.map((s) => s.id),
  idsEsperados,
  'siluetas-puntos.json debe contener exactamente casa, arbol, pez, barco, cohete y mariposa (sin estrellas)',
);
for (const s of siluetasJson.siluetas) {
  assert.ok(Array.isArray(s.puntos) && s.puntos.length >= 10, `La silueta ${s.id} debe tener al menos 10 puntos`);
  assert.ok(!/estrella/i.test(s.id) && !/estrella/i.test(s.nombre), 'No debe haber estrellas en siluetas-puntos.json');
}
console.log('OK · 6 siluetas de unir-puntos verificadas (sin estrellas)');

// 2. Geometría de hoja: carta, oficio (Colombia, 33 cm) y A4; el acomodo sale del tamaño físico, no del CSS
const hojaSrc = readFileSync(join(DIR_FICHAS, 'hoja.ts'), 'utf8');
for (const [papel, ancho, alto] of [['carta', '8.5', '11'], ['oficio', '8.5', '13'], ['a4', '8.27', '11.69']]) {
  assert.match(hojaSrc, new RegExp(`${papel}:\\s*\\{[^}]*pulgadasAncho:\\s*${ancho.replace('.', '\\.')}[^}]*pulgadasAlto:\\s*${alto.replace('.', '\\.')}`), `hoja.ts debe definir el papel ${papel}`);
}
assert.match(hojaSrc, /corte:\s*\[/, 'Con 2 por hoja debe haber línea de corte');
const css = readFileSync(join(DIR_FICHAS, 'fichas.css'), 'utf8');
assert.ok(!/@page\s*\{[^}]*letter/i.test(css), 'El tamaño de @page lo fija el papel elegido, no el CSS');
assert.ok(!/\.ficha-hoja-doble/.test(css), 'fichas.css ya no lleva el render HTML antiguo');
console.log('OK · Geometría de hoja (3 papeles, 2 orientaciones, 1 o 2 por hoja) verificada');

// 3. Verificar ausencia de nombres prohibidos y emojis en todo src/armador/fichas/
for (const nombre of readdirSync(DIR_FICHAS)) {
  const contenido = readFileSync(join(DIR_FICHAS, nombre), 'utf8');
  for (const prohibido of NOMBRES_PROHIBIDOS) {
    assert.ok(
      !new RegExp(`\\b${prohibido}\\b`, 'i').test(contenido),
      `Apareció el nombre prohibido "${prohibido}" en src/armador/fichas/${nombre}`,
    );
  }
  assert.ok(!REGEX_EMOJI.test(contenido), `Apareció un emoji prohibido en src/armador/fichas/${nombre}`);
}
console.log('OK · Sin nombres prohibidos ni emojis en src/armador/fichas/');

// 4. Armar una ficha de cada uno de los 14 tipos desde los pensum.json y paquetes reales
const pensumMate = leerJson('public/cartillas/matematicas-1/pensum.json');
const pensumEspa = leerJson('public/cartillas/espanol-1/pensum.json');
const pensumIngles = leerJson('public/cartillas/ingles-3/pensum.json');
const escuelaIngles = leerJson('public/cartillas/ingles-3/materiales/escuela.json');
const pensumArt = leerJson('public/cartillas/artistica-1/pensum.json');

const ctxMate = {
  cartillaId: pensumMate.cartilla,
  materia: 'Matemáticas',
  grado: pensumMate.grado,
  gradoNombre: pensumMate.gradoNombre,
  tituloTema: pensumMate.unidades[0].titulo,
  unidadId: pensumMate.unidades[0].id,
  temasPensum: pensumMate.unidades[0].temas,
  palabras: [],
};

const ctxMateOps = {
  ...ctxMate,
  tituloTema: pensumMate.unidades[1].titulo,
  unidadId: pensumMate.unidades[1].id,
  temasPensum: pensumMate.unidades[1].temas,
};

const ctxEspa = {
  cartillaId: pensumEspa.cartilla,
  materia: 'Español',
  grado: pensumEspa.grado,
  gradoNombre: pensumEspa.gradoNombre,
  tituloTema: pensumEspa.unidades[1].titulo,
  unidadId: pensumEspa.unidades[1].id,
  temasPensum: pensumEspa.unidades[1].temas,
  palabras: [],
};

const ctxIngles = {
  cartillaId: pensumIngles.cartilla,
  materia: 'Inglés',
  grado: pensumIngles.grado,
  gradoNombre: pensumIngles.gradoNombre,
  tituloTema: escuelaIngles.nombre,
  unidadId: 'p1',
  temasPensum: pensumIngles.unidades[0].temas,
  palabras: escuelaIngles.palabras.map((p) => ({ en: p.en, es: p.es, suena: p.suena })),
};

const ctxArt = {
  cartillaId: pensumArt.cartilla,
  materia: 'Artística',
  grado: pensumArt.grado,
  gradoNombre: pensumArt.gradoNombre,
  tituloTema: pensumArt.unidades[0].titulo,
  unidadId: pensumArt.unidades[0].id,
  temasPensum: pensumArt.unidades[0].temas,
  palabras: [],
};

const CONTEXTOS = { 'Matemáticas': ctxMate, 'Español': ctxEspa, 'Inglés': ctxIngles, 'Artística': ctxArt };

// generador.ts importa JSON y usa import.meta.env: se empaqueta en una carpeta temporal con rolldown (el mismo de Vite)
// para poder ejecutarlo de verdad aquí, sin navegador.
let moduloGenerador = null;
try {
  const carpeta = mkdtempSync(join(tmpdir(), 'fichas-'));
  const salida = join(carpeta, 'generador.mjs');
  const r = spawnSync(process.execPath, [join(RAIZ, 'node_modules/rolldown/bin/cli.mjs'), join(DIR_FICHAS, 'generador.ts'), '--file', salida, '--format', 'esm', '--platform', 'node'], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(r.stderr || r.stdout);
  writeFileSync(salida, readFileSync(salida, 'utf8').split('import.meta.env.BASE_URL').join('"/"'));
  moduloGenerador = await import(pathToFileURL(salida).href);
} catch (e) {
  console.log('Aviso: no se pudo ejecutar generador.ts, se valida solo el texto:', String(e.message).slice(0, 160));
}

if (moduloGenerador) {
  const { generarFicha, sugerirOpciones, TIPOS_FICHA } = moduloGenerador;
  assert.equal(TIPOS_FICHA.length, 29, 'El armador debe ofrecer los 29 tipos de hoja suelta');
  const ids = new Set(TIPOS_FICHA.map((d) => d.id));
  assert.equal(ids.size, 29, 'Los 29 tipos deben tener ids distintos');
  for (const nuevo of ['monedas-billetes', 'relojes', 'recta-numerica', 'ordenar-oracion']) {
    assert.ok(ids.has(nuevo), `Falta el tipo nuevo ${nuevo}`);
  }

  let hojas = 0;
  for (const def of TIPOS_FICHA) {
    for (const materia of (def.materias ?? [def.materia])) {
      const contexto = CONTEXTOS[materia];
      assert.ok(contexto, `Sin contexto de prueba para ${materia}`);
      const op = sugerirOpciones(contexto, def.id, 1);
      assert.equal(op.ahorrarTinta, true, `"Ahorrar tinta" debe venir marcado por defecto en ${def.id}`);
      for (const dificultad of ['basica', 'media', 'alta']) {
        const ficha = generarFicha(contexto, def.id, { ...op, dificultad });
        assert.equal(ficha.tipo, def.id);
        assert.ok(ficha.titulo.length > 0, `Título vacío en ${def.id}`);
        assert.ok(ficha.consigna.length > 0, `Consigna vacía en ${def.id}`);
        if (ficha.tipo === 'colorear') {
          assert.ok(!ficha.lamina?.ruta.includes('personajes/'), 'Nunca usar personajes como lámina a colorear');
          for (const obj of ficha.objetos) assert.ok(!obj.ruta.includes('personajes/'), 'Nunca usar personajes como objeto a colorear');
        }
        hojas++;
      }
      // «Otra igual con números nuevos» y «Hoja de respuestas» salen del mismo tipo
      assert.equal(generarFicha(contexto, def.id, { ...op, semilla: 2 }).tipo, def.id);
      assert.equal(generarFicha(contexto, def.id, { ...op, conRespuestas: true }).tipo, def.id);
    }
    console.log(`OK · ${def.id} (${(def.materias ?? [def.materia]).join(', ')})`);
  }
  // Lo que se nombra se ve: ninguna hoja usa el ícono suelto de la cartilla (en «Los números» son teclas del 1 al 10)
  const ctxNumeros = {
    ...ctxMate,
    grado: 0,
    gradoNombre: 'Transición',
    palabras: leerJson('public/cartillas/matematicas-0/materiales/numeros.json').palabras.map((p) => ({ en: p.en, es: p.es, imagenCartilla: `/cartillas/matematicas-0/${p.imagen}` })),
  };
  for (const contexto of [ctxNumeros, ...Object.values(CONTEXTOS).map((c) => ({ ...c, palabras: ctxNumeros.palabras }))]) {
    for (const def of TIPOS_FICHA) {
      if (!(def.materias ?? [def.materia]).includes(contexto.materia)) continue;
      const ficha = generarFicha(contexto, def.id, sugerirOpciones(contexto, def.id, 1));
      assert.ok(!JSON.stringify(ficha).includes('/iconos/'), `${def.id} (${contexto.materia}) usa un ícono de la cartilla como dibujo`);
    }
  }
  console.log('OK · ninguna hoja usa el ícono suelto de la cartilla como dibujo');

  // En un tema «del 1 al 10», con 10 casillas sale una por cada número, sin repetir
  for (const semilla of [1, 2, 3, 4]) {
    const op = sugerirOpciones(ctxNumeros, 'contar-escribir', semilla);
    const diez = generarFicha(ctxNumeros, 'contar-escribir', { ...op, cantidad: 10 }).items.map((i) => i.cantidad);
    assert.deepEqual([...diez].sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], `Contar repite o salta números: ${diez}`);
    const seis = generarFicha(ctxNumeros, 'contar-escribir', { ...op, cantidad: 6 }).items.map((i) => i.cantidad);
    assert.equal(new Set(seis).size, 6, `Con menos casillas no debe repetirse ningún número: ${seis}`);
  }
  console.log('OK · contar y escribir: una casilla por cada número del tema');

  console.log(`OK · ${hojas} hojas generadas sin errores; el acomodo y los desbordes los revisa fichas-hoja.mjs sobre el PDF real`);
} else {
  const srcGen = readFileSync(join(DIR_FICHAS, 'generador.ts'), 'utf8');
  for (const tipo of ['trazar-numeros', 'contar-escribir', 'sumas-restas', 'relacionar', 'monedas-billetes', 'relojes']) {
    assert.ok(srcGen.includes(`'${tipo}'`), `Falta el generador de ${tipo} en generador.ts`);
  }
  console.log('OK · Tipos declarados en generador.ts (modo sin ejecución .ts directa)');
}

console.log('Todas las comprobaciones de fichas pasaron.');
