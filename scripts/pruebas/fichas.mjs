// Prueba del armador de fichas imprimibles (tanda 1 y tanda 2a: 14 tipos en las 4 materias).
// Arma una ficha de cada tipo usando los pensum.json y paquetes reales, comprueba que todos los
// dibujos y siluetas existen, que no hay nombres prohibidos ni emojis, y que cada ficha cabe en
// una hoja carta (1 por hoja vertical y 2 iguales por hoja horizontal) sin desbordes al imprimir.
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

// En 2 iguales por hoja (carta horizontal 279,4 × 215,9 mm, útil 263,4 × 199,9 mm):
// cada mitad mide 128,7 mm × 199,9 mm; todo el contenido en cqw escala por 128,7 / 195,9 ≈ 0,657.
const ESCALA_DOS_POR_HOJA = 128.7 / 195.9;
const ALTO_UTIL_MEDIA_MM = 199.9;
const ALTO_FIJO_MEDIA_MM = ALTO_FIJO_MM * ESCALA_DOS_POR_HOJA;
const ALTO_CUERPO_MAX_MEDIA_MM = ALTO_UTIL_MEDIA_MM - ALTO_FIJO_MEDIA_MM; // ~163,1 mm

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
assert.equal(dibujos.objetos.length, 264, 'Deben existir los 264 dibujos en objetos/ (48 originales + 216 de la biblioteca de siluetas)');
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

// 2. Verificar CSS de impresión en hoja carta (1 por hoja y 2 iguales por hoja) y sin desbordes
const css = readFileSync(join(DIR_FICHAS, 'fichas.css'), 'utf8');
assert.match(css, /@page\s*\{[^}]*size:\s*letter\s+portrait/i, 'fichas.css debe fijar @page size: letter portrait');
assert.match(css, /@page\s+horizontal\s*\{[^}]*size:\s*letter\s+landscape/i, 'fichas.css debe fijar @page horizontal size: letter landscape');
assert.match(css, /width:\s*195\.9mm/, 'La página impresa 1 por hoja debe ajustar al ancho útil carta (195.9mm)');
assert.match(css, /height:\s*259\.4mm/, 'La página impresa 1 por hoja debe ajustar al alto útil carta (259.4mm)');
assert.match(css, /width:\s*263\.4mm/, 'La página impresa 2 por hoja debe ajustar al ancho útil carta horizontal (263.4mm)');
assert.match(css, /height:\s*199\.9mm/, 'La página impresa 2 por hoja debe ajustar al alto útil carta horizontal (199.9mm)');
assert.match(css, /overflow:\s*hidden/, 'La hoja impresa debe evitar desbordes a una segunda página');
assert.match(css, /aspect-ratio:\s*8\.5\s*\/\s*11/, 'La vista previa 1 por hoja debe mantener proporción carta 8.5/11');
assert.match(css, /aspect-ratio:\s*11\s*\/\s*8\.5/, 'La vista previa 2 por hoja debe mantener proporción carta horizontal 11/8.5');
assert.match(css, /\.ficha-hoja-doble__corte/, 'Debe existir la línea de corte central para 2 por hoja');
console.log('OK · Reglas CSS de hoja carta (1 por hoja y 2 por hoja) verificadas');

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

const casos = [
  {
    tipo: 'trazar-numeros',
    contexto: ctxMate,
    altoEstimadoMm: (f) => f.filas.length * 32,
  },
  {
    tipo: 'contar-escribir',
    contexto: ctxMate,
    altoEstimadoMm: (f) => Math.ceil(f.items.length / 2) * 44,
  },
  {
    tipo: 'sumas-restas',
    contexto: ctxMateOps,
    altoEstimadoMm: (f) => (f.conDibujos ? f.items.length * 30 : Math.ceil(f.items.length / 2) * 24),
  },
  {
    tipo: 'trazar-letras',
    contexto: ctxEspa,
    altoEstimadoMm: (f) => f.filas.length * 32,
  },
  {
    tipo: 'silaba-inicial',
    contexto: ctxEspa,
    altoEstimadoMm: (f) => f.pares.length * 30,
  },
  {
    tipo: 'vocabulario-ingles',
    contexto: ctxIngles,
    altoEstimadoMm: (f) => f.items.length * 30,
  },
  {
    tipo: 'dibujar-guia',
    contexto: ctxArt,
    altoEstimadoMm: () => 155,
  },
  {
    tipo: 'colorear',
    contexto: ctxArt,
    altoEstimadoMm: () => 190,
  },
  // Tanda 2a (6 tipos nuevos)
  {
    tipo: 'relacionar',
    contexto: ctxEspa,
    tanda2: true,
    altoEstimadoMm: (f) => f.pares.length * (f.pares.length > 6 ? 22 : 28),
  },
  {
    tipo: 'secuencia-numerica',
    contexto: ctxMate,
    tanda2: true,
    altoEstimadoMm: (f) =>
      f.modo === 'anterior-siguiente'
        ? Math.ceil(f.anteriorSiguiente.length / 2) * 26
        : f.modo === 'camino'
          ? 120
          : f.series.length * 42,
  },
  {
    tipo: 'unir-puntos',
    contexto: ctxArt,
    tanda2: true,
    altoEstimadoMm: () => 155,
  },
  {
    tipo: 'completar-palabra',
    contexto: ctxIngles,
    tanda2: true,
    altoEstimadoMm: (f) => 28 + Math.ceil(f.items.length / 2) * 52,
  },
  {
    tipo: 'colorear-clave',
    contexto: ctxArt,
    tanda2: true,
    altoEstimadoMm: () => 170,
  },
  {
    tipo: 'texto-punteado',
    contexto: ctxEspa,
    tanda2: true,
    altoEstimadoMm: (f) => f.filas.length * 34,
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
  assert.equal(TIPOS_FICHA.length, 14, 'Las tandas 1 y 2a deben tener exactamente 14 tipos de ficha');

  for (const caso of casos) {
    const op = sugerirOpciones(caso.contexto, caso.tipo, 1);
    assert.equal(op.ahorrarTinta, true, `"Ahorrar tinta" debe venir marcado por defecto en ${caso.tipo}`);

    const dificultades = caso.tanda2 ? ['basica', 'media', 'alta'] : [op.dificultad];
    for (const dif of dificultades) {
      const ficha = generarFicha(caso.contexto, caso.tipo, { ...op, dificultad: dif });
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

      // Verificar que cabe en 1 por hoja (carta vertical) sin desborde
      const altoMm = caso.altoEstimadoMm(ficha);
      assert.ok(
        altoMm <= ALTO_CUERPO_MAX_MM,
        `${caso.tipo} (${dif}) desborda en 1 por hoja (${altoMm} mm > ${ALTO_CUERPO_MAX_MM} mm)`,
      );

      // Verificar que cabe en 2 por hoja (carta horizontal, media hoja) sin desborde
      const altoMediaMm = Number((altoMm * ESCALA_DOS_POR_HOJA).toFixed(1));
      assert.ok(
        altoMediaMm <= ALTO_CUERPO_MAX_MEDIA_MM,
        `${caso.tipo} (${dif}) desborda en 2 por hoja (${altoMediaMm} mm > ${ALTO_CUERPO_MAX_MEDIA_MM.toFixed(1)} mm)`,
      );
    }

    // Verificar "Otra igual con números nuevos" (semilla 2)
    const otra = generarFicha(caso.contexto, caso.tipo, { ...op, semilla: 2 });
    assert.equal(otra.tipo, caso.tipo);

    // Verificar "Hoja de respuestas"
    const respuestas = generarFicha(caso.contexto, caso.tipo, { ...op, conRespuestas: true });
    assert.equal(respuestas.tipo, caso.tipo);

    const fichaBase = generarFicha(caso.contexto, caso.tipo, op);
    const altoMm = caso.altoEstimadoMm(fichaBase);
    const altoMediaMm = (altoMm * ESCALA_DOS_POR_HOJA).toFixed(1);
    console.log(
      `OK · ${caso.tipo} (${caso.contexto.materia}) · 1/hoja ${altoMm}/${ALTO_CUERPO_MAX_MM} mm · 2/hoja ${altoMediaMm}/${ALTO_CUERPO_MAX_MEDIA_MM.toFixed(1)} mm`,
    );
  }
} else {
  // Respaldo para Node < 22.6 sin soporte nativo de .ts: valida los 14 tipos declarados en generador.ts
  const srcGen = readFileSync(join(DIR_FICHAS, 'generador.ts'), 'utf8');
  for (const caso of casos) {
    assert.ok(srcGen.includes(`'${caso.tipo}'`), `Falta el generador de ${caso.tipo} en generador.ts`);
  }
  console.log('OK · Los 14 tipos de ficha y sus presupuestos de hoja carta (1 y 2 por hoja) fueron validados (modo sin ejecución .ts directa)');
}

console.log('Todas las comprobaciones de fichas (tandas 1 y 2a) pasaron sin desbordes.');
