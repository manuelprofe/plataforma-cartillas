// El intruso en las 24 cartillas, sin navegador: solo juegan temas que son un grupo claro, cada palabra existe con su
// dibujo, hay de dónde sacar intrusos y ningún intruso posible está en el tema ni comparte grupo con él.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { TEMAS_INTRUSO } from '../../src/proyectar/juegos/temasIntruso.ts';

const RAIZ = 'public/cartillas';
let fallas = 0;
const comprobar = (ok, m) => {
  if (!ok) fallas++;
  if (!ok) console.log(`FALLA ${m}`);
};
const bajo = (t) => t.trim().toLowerCase();
const leer = (f) => JSON.parse(readFileSync(f, 'utf8'));
// Temas cuya regla es una letra, un sonido, una tilde o la gramática: allí una palabra ajena también puede servir.
const DE_REGLA = /vocales|«|sílaba|silaba|rima|acento|tild|ortograf|letra|escribo bien|escribo mejor|golpes de voz|clases de palabras|gramática|oración|nombres|cómo son|^m, p|^t, n|^r, c|^g, j|puntúo|empieza|uno, varios/i;

const cartillas = readdirSync(RAIZ).filter((c) => existsSync(`${RAIZ}/${c}/materiales/indice.json`));
comprobar(cartillas.length === 24, `se recorren 24 cartillas (${cartillas.length})`);
for (const c of Object.keys(TEMAS_INTRUSO)) comprobar(cartillas.includes(c), `${c} existe`);
let juegan = 0;
for (const c of cartillas) {
  const indice = leer(`${RAIZ}/${c}/materiales/indice.json`);
  const docs = new Map();
  for (const t of indice.temas.filter((x) => x.archivo)) {
    const f = [`${RAIZ}/${c}/${t.archivo}`, `${RAIZ}/${c}/materiales/${t.archivo}`].find(existsSync);
    if (f) docs.set(t.id, { nombre: t.nombre, palabras: (leer(f).palabras ?? []).filter((p) => p.en && p.imagen) });
  }
  const lista = TEMAS_INTRUSO[c] ?? {};
  for (const [id, regla] of Object.entries(lista)) {
    const doc = docs.get(id);
    comprobar(doc, `${c}/${id}: el tema existe`);
    if (!doc) continue;
    const todas = new Set(doc.palabras.map((p) => bajo(p.en)));
    for (const w of regla.palabras) comprobar(todas.has(bajo(w)), `${c}/${id}: «${w}» está en el tema con su dibujo`);
    if (regla.soloPresta) continue;
    juegan++;
    comprobar(!DE_REGLA.test(doc.nombre), `${c}/${id} «${doc.nombre}» no es un tema de letras, sonidos ni gramática`);
    const dibujos = new Set(doc.palabras.filter((p) => regla.palabras.map(bajo).includes(bajo(p.en))).map((p) => p.imagen));
    comprobar(regla.palabras.length >= 3 && dibujos.size >= 3, `${c}/${id}: 3 palabras o más con dibujo distinto (${dibujos.size})`);
    const ajenos = Object.entries(lista)
      .filter(([o, r]) => o !== id && !r.grupos.some((g) => regla.grupos.includes(g)))
      .flatMap(([, r]) => r.palabras)
      .filter((w) => !todas.has(bajo(w)));
    comprobar(new Set(ajenos.map(bajo)).size >= 2, `${c}/${id}: hay intrusos de otro grupo (${ajenos.length})`);
  }
}
console.log(`${juegan} temas juegan El intruso en ${Object.keys(TEMAS_INTRUSO).length} cartillas`);
console.log(fallas ? `${fallas} fallas` : 'El intruso: todo bien.');
process.exit(fallas ? 1 : 0);
