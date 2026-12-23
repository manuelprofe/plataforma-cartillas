// Dibujos propios en lugar de emojis en los materiales: cada equivalencia existe y nunca deja dos opciones de una
// misma pregunta con el mismo dibujo. Dice qué parte de los íconos ya está cubierta.
// Uso: `node scripts/pruebas/dibujos-propios.mjs` (sin navegador).
import { existsSync, readFileSync, readdirSync } from 'node:fs';
const mapa = JSON.parse(readFileSync('src/materiales/dibujosPropios.json', 'utf8'));
const fallos = [];
for (const [i, r] of Object.entries(mapa)) if (!existsSync(`public/${r}`)) fallos.push(`${i}: no existe ${r}`);
const nombres = (o) => [...new Set([...JSON.stringify(o).matchAll(/iconos\/([\w.-]+)\.svg/g)].map((x) => x[1]))];
const usos = new Map();
let total = 0;
const recorrer = (o, f) => {
  if (Array.isArray(o)) return o.forEach((x) => recorrer(x, f));
  if (!o || typeof o !== 'object') return;
  if (o.tipo === 'item-prueba') {
    const d = nombres(o).map((n) => mapa[n]).filter(Boolean);
    if (new Set(d).size !== d.length) fallos.push(`${f}: pregunta ${o.numero} repite dibujo (${d.join(', ')})`);
  }
  Object.values(o).forEach((x) => recorrer(x, f));
};
for (const c of readdirSync('public/cartillas')) {
  const carpeta = `public/cartillas/${c}/materiales`;
  if (!existsSync(carpeta)) continue;
  for (const a of readdirSync(carpeta).filter((x) => x.endsWith('.json'))) {
    const t = readFileSync(`${carpeta}/${a}`, 'utf8');
    for (const [, n] of t.matchAll(/iconos\/([\w.-]+)\.svg/g)) { total++; usos.set(n, (usos.get(n) ?? 0) + 1); }
    recorrer(JSON.parse(t), `${c}/${a}`);
  }
}
// A color (juegos, repaso y proyección): el dibujo existe y dos tarjetas de una misma lista no quedan iguales.
const color = JSON.parse(readFileSync('src/dibujosColor.json', 'utf8'));
for (const [i, d] of Object.entries(color)) if (!existsSync(`public/fichas/dibujos/color/${d}.webp`)) fallos.push(`${i}: no existe el dibujo a color ${d}`);
let aColor = 0, todos = 0;
const listas = (o, f) => {
  if (!o || typeof o !== 'object') return;
  if (Array.isArray(o)) {
    const solos = o.map(nombres).filter((n) => n.length === 1).map((n) => n[0]);
    const de = new Map();
    for (const n of new Set(solos)) if (color[n]) de.set(color[n], [...(de.get(color[n]) ?? []), n]);
    for (const [d, ns] of de) if (ns.length > 1) fallos.push(`${f}: ${ns.join(' y ')} quedan con el mismo dibujo a color (${d})`);
  }
  Object.values(o).forEach((x) => listas(x, f));
};
for (const c of readdirSync('public/cartillas')) for (const parte of ['cartilla.json', 'repasos', 'materiales']) {
  const r = `public/cartillas/${c}/${parte}`;
  if (!existsSync(r)) continue;
  for (const a of parte.endsWith('.json') ? [r] : readdirSync(r).filter((x) => x.endsWith('.json')).map((x) => `${r}/${x}`)) {
    const t = readFileSync(a, 'utf8');
    for (const [, n] of t.matchAll(/iconos\/([\w.-]+)\.svg/g)) { todos++; if (color[n]) aColor++; }
    listas(JSON.parse(t), a.slice(17));
  }
}
console.log(`A color: ${aColor} de ${todos} usos (${Math.round((100 * aColor) / todos)} %).`);
const cubiertos = [...usos].reduce((s, [n, k]) => s + (mapa[n] ? k : 0), 0);
console.log(`Cubiertos ${cubiertos} de ${total} usos (${Math.round((100 * cubiertos) / total)} %), con ${Object.keys(mapa).length} equivalencias.`);
if (process.env.FALTAN) console.log([...usos].filter(([n]) => !mapa[n]).sort((a, b) => b[1] - a[1]).map(([n, k]) => `${n} ${k}`).join('\n'));
console.log(fallos.length ? `${fallos.join('\n')}\n${fallos.length} fallas` : 'Todo bien');
process.exit(fallos.length ? 1 : 0);
