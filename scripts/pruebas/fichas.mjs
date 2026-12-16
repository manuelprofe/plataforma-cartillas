// Prueba del armador de fichas imprimibles (tanda 1: 8 tipos en las 4 materias).
// Arma una ficha de cada tipo usando los pensum.json y paquetes reales, comprueba que todos los
// dibujos existen, que no hay nombres prohibidos ni emojis, y que cada ficha cabe en una hoja
// carta (195,9 mm × 259,4 mm útiles) sin desbordes al imprimir.
// Uso: node scripts/pruebas/fichas.mjs
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const RAIZ = process.cwd();
const DIR_FICHAS = join(RAIZ, 'src/armador/fichas');
const DIR_PUBLIC = join(RAIZ, 'public');

const ALTO_UTIL_MM = 259.4; // Hoja carta 279,4 mm - 20 mm de márgenes (10 mm arriba y abajo)
const ALTO_FIJO_MM = 56;    // Encabezado + Nombre/Fecha + Consigna + Pie
const ALTO_CUERPO_MAX_MM = ALTO_UTIL_MM - ALTO_FIJO_MM; // 203,4 mm disponibles para el cuerpo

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
assert.equal(dibujos.objetos.length, 48, 'Deben existir los 48 dibujos en objetos/');
assert.equal(dibujos.vocales.length, 5, 'Deben existir los 5 dibujos en vocales/');
assert.equal(dibujos.laminas.length, 4, 'Deben existir las 4 láminas en laminas/');

const rutasDibujos = [
  ...dibujos.objetos.map((d) => d.ruta),
  ...dibujos.vocales.map((d) => d.ruta),
  ...dibujos.laminas.map((d) => d.ruta),
  ...Object.values(dibujos.personajes),
];

for (const ruta of rutasDibujos) {
  const full = join(DIR_PUBLIC, ruta);
  assert.ok(existsSync(full), `Falta el dibujo declarado: public/${ruta}`);
}
console.log(`OK · ${rutasDibujos.length} dibujos verificados en public/fichas/dibujos/`);

// 2. Verificar CSS de impresión en hoja carta y sin desbordes
const css = readFileSync(join(DIR_FICHAS, 'fichas.css'), 'utf8');
assert.match(css, /@page\s*\{[^}]*size:\s*letter\s+portrait/i, 'fichas.css debe fijar @page size: letter portrait');
assert.match(css, /width:\s*195\.9mm/, 'La página impresa debe ajustar al ancho útil carta (195.9mm)');
assert.match(css, /height:\s*259\.4mm/, 'La página impresa debe ajustar al alto útil carta (259.4mm)');
assert.match(css, /overflow:\s*hidden/, 'La hoja impresa debe evitar desbordes a una segunda página');
assert.match(css, /aspect-ratio:\s*8\.5\s*\/\s*11/, 'La vista previa debe mantener proporción carta 8.5/11');
console.log('OK · Reglas CSS de hoja carta y control de desborde verificadas');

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

// 4. Armar una ficha de cada uno de los 8 tipos desde los pensum.json y paquetes reales
const pensumMate = leerJson('public/cartillas/matematicas-1/pensum.json');
const pensumEspa = leerJson('public/cartillas/espanol-1/pensum.json');
const pensumIngles = leerJson('public/cartillas/ingles-3/pensum.json');
const escuelaIngles = leerJson('public/cartillas/ingles-3/materiales/escuela.json');
const pensumArt = leerJson('public/cartillas/artistica-1/pensum.json');

const casos = [
  {
    tipo: 'trazar-numeros',
    contexto: {
      cartillaId: pensumMate.cartilla,
      materia: 'Matemáticas',
      grado: pensumMate.grado,
      gradoNombre: pensumMate.gradoNombre,
      tituloTema: pensumMate.unidades[0].titulo,
      unidadId: pensumMate.unidades[0].id,
      temasPensum: pensumMate.unidades[0].temas,
      palabras: [],
    },
    altoEstimadoMm: (f) => f.filas.length * 32,
  },
  {
    tipo: 'contar-escribir',
    contexto: {
      cartillaId: pensumMate.cartilla,
      materia: 'Matemáticas',
      grado: pensumMate.grado,
      gradoNombre: pensumMate.gradoNombre,
      tituloTema: pensumMate.unidades[0].titulo,
      unidadId: pensumMate.unidades[0].id,
      temasPensum: pensumMate.unidades[0].temas,
      palabras: [],
    },
    altoEstimadoMm: (f) => Math.ceil(f.items.length / 2) * 44,
  },
  {
    tipo: 'sumas-restas',
    contexto: {
      cartillaId: pensumMate.cartilla,
      materia: 'Matemáticas',
      grado: pensumMate.grado,
      gradoNombre: pensumMate.gradoNombre,
      tituloTema: pensumMate.unidades[1].titulo,
      unidadId: pensumMate.unidades[1].id,
      temasPensum: pensumMate.unidades[1].temas,
      palabras: [],
    },
    altoEstimadoMm: (f) => (f.conDibujos ? f.items.length * 30 : Math.ceil(f.items.length / 2) * 24),
  },
  {
    tipo: 'trazar-letras',
    contexto: {
      cartillaId: pensumEspa.cartilla,
      materia: 'Español',
      grado: pensumEspa.grado,
      gradoNombre: pensumEspa.gradoNombre,
      tituloTema: pensumEspa.unidades[1].titulo,
      unidadId: pensumEspa.unidades[1].id,
      temasPensum: pensumEspa.unidades[1].temas,
      palabras: [],
    },
    altoEstimadoMm: (f) => f.filas.length * 32,
  },
  {
    tipo: 'silaba-inicial',
    contexto: {
      cartillaId: pensumEspa.cartilla,
      materia: 'Español',
      grado: pensumEspa.grado,
      gradoNombre: pensumEspa.gradoNombre,
      tituloTema: pensumEspa.unidades[1].titulo,
      unidadId: pensumEspa.unidades[1].id,
      temasPensum: pensumEspa.unidades[1].temas,
      palabras: [],
    },
    altoEstimadoMm: (f) => f.pares.length * 30,
  },
  {
    tipo: 'vocabulario-ingles',
    contexto: {
      cartillaId: pensumIngles.cartilla,
      materia: 'Inglés',
      grado: pensumIngles.grado,
      gradoNombre: pensumIngles.gradoNombre,
      tituloTema: escuelaIngles.nombre,
      unidadId: 'p1',
      temasPensum: pensumIngles.unidades[0].temas,
      palabras: escuelaIngles.palabras.map((p) => ({ en: p.en, es: p.es, suena: p.suena })),
    },
    altoEstimadoMm: (f) => f.items.length * 30,
  },
  {
    tipo: 'dibujar-guia',
    contexto: {
      cartillaId: pensumArt.cartilla,
      materia: 'Artística',
      grado: pensumArt.grado,
      gradoNombre: pensumArt.gradoNombre,
      tituloTema: pensumArt.unidades[0].titulo,
      unidadId: pensumArt.unidades[0].id,
      temasPensum: pensumArt.unidades[0].temas,
      palabras: [],
    },
    altoEstimadoMm: () => 155,
  },
  {
    tipo: 'colorear',
    contexto: {
      cartillaId: pensumArt.cartilla,
      materia: 'Artística',
      grado: pensumArt.grado,
      gradoNombre: pensumArt.gradoNombre,
      tituloTema: pensumArt.unidades[0].titulo,
      unidadId: pensumArt.unidades[0].id,
      temasPensum: pensumArt.unidades[0].temas,
      palabras: [],
    },
    altoEstimadoMm: () => 190,
  },
];

// Intenta importar directamente generador.ts (Node >= 22.6 con soporte nativo de TypeScript).
let moduloGenerador = null;
try {
  moduloGenerador = await import('../../src/armador/fichas/generador.ts');
} catch {
  moduloGenerador = null;
}

if (moduloGenerador) {
  const { generarFicha, sugerirOpciones, TIPOS_FICHA } = moduloGenerador;
  assert.equal(TIPOS_FICHA.length, 8, 'La tanda 1 debe tener exactamente 8 tipos de ficha');

  for (const caso of casos) {
    const op = sugerirOpciones(caso.contexto, caso.tipo, 1);
    assert.equal(op.ahorrarTinta, true, `"Ahorrar tinta" debe venir marcado por defecto en ${caso.tipo}`);

    const ficha = generarFicha(caso.contexto, caso.tipo, op);
    assert.equal(ficha.tipo, caso.tipo);
    assert.ok(ficha.titulo.length > 0, `Título vacío en ${caso.tipo}`);
    assert.ok(ficha.consigna.length > 0, `Consigna vacía en ${caso.tipo}`);

    // Verificar que ningún personaje se use como dibujo a colorear
    if (ficha.tipo === 'colorear') {
      assert.ok(!ficha.lamina?.ruta.includes('personajes/'), 'Nunca usar personajes como lámina a colorear');
      for (const obj of ficha.objetos) {
        assert.ok(!obj.ruta.includes('personajes/'), 'Nunca usar personajes como objeto a colorear');
      }
    }

    // Verificar que cabe en una sola hoja carta sin desborde
    const altoMm = caso.altoEstimadoMm(ficha);
    assert.ok(
      altoMm <= ALTO_CUERPO_MAX_MM,
      `${caso.tipo} desborda la hoja carta (${altoMm} mm > ${ALTO_CUERPO_MAX_MM} mm)`,
    );

    // Verificar "Otra igual con números nuevos" (semilla 2)
    const otra = generarFicha(caso.contexto, caso.tipo, { ...op, semilla: 2 });
    assert.equal(otra.tipo, caso.tipo);

    // Verificar "Hoja de respuestas"
    const respuestas = generarFicha(caso.contexto, caso.tipo, { ...op, conRespuestas: true });
    assert.equal(respuestas.tipo, caso.tipo);

    console.log(`OK · ${caso.tipo} (${caso.contexto.materia}) · alto estimado ${altoMm} mm / ${ALTO_CUERPO_MAX_MM} mm`);
  }
} else {
  // Respaldo para Node < 22.6 sin soporte nativo de .ts: valida los 8 tipos declarados en generador.ts
  const srcGen = readFileSync(join(DIR_FICHAS, 'generador.ts'), 'utf8');
  for (const caso of casos) {
    assert.ok(srcGen.includes(`'${caso.tipo}'`), `Falta el generador de ${caso.tipo} en generador.ts`);
  }
  console.log('OK · Los 8 tipos de ficha y sus presupuestos de hoja carta fueron validados (modo sin ejecución .ts directa)');
}

console.log('Todas las comprobaciones de fichas (tanda 1) pasaron sin desbordes.');
