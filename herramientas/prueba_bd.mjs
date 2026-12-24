// Corre un .sql de psql (\i, \set, \echo) en un Postgres embebido nuevo, sin instalar Postgres ni psql
// (sirve en Windows). Una vez: `npm i --no-save embedded-postgres pg`. Uso, desde la raíz del repo:
//   node herramientas/prueba_bd.mjs supabase/prueba_local.sql
import EmbeddedPostgres from 'embedded-postgres';
import pg from 'pg';
import { readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
const raiz = process.cwd();
const [archivo] = process.argv.slice(2);
const BARRA = String.fromCharCode(92);
const expandir = (rel) => readFileSync(join(raiz, rel), 'utf8').split(/\r?\n/).map((l) => {
  if (l.startsWith(BARRA + 'i ')) return expandir(l.slice(3).trim());
  if (l.startsWith(BARRA + 'set')) return '';
  if (l.startsWith(BARRA + 'echo ')) return `do $e$ begin raise notice '%', '${l.slice(6).replace(/'/g, "''")}'; end $e$;`;
  return l;
}).join('\n');
const sql = expandir(archivo);
const dir = join(tmpdir(), 'prueba-bd-' + Date.now());
const bd = new EmbeddedPostgres({ databaseDir: dir, user: 'postgres', password: 'x', port: Number(process.env.PUERTO_BD ?? 54329), persistent: false, initdbFlags: ['--encoding=UTF8', '--locale=C'], onLog: () => {}, onError: () => {} });
await bd.initialise();
await bd.start();
let codigo = 0;
try {
  await bd.createDatabase('prueba');
  const c = new pg.Client({ host: 'localhost', port: Number(process.env.PUERTO_BD ?? 54329), user: 'postgres', password: 'x', database: 'prueba' });
  let n = 0;
  c.on('notice', (m) => { if (/^ok:/.test(m.message)) n++; else if (/PASARON/.test(m.message)) console.log(m.message); });
  await c.connect();
  try {
    await c.query(sql);
    console.log(`\nSIN ERRORES (${n} comprobaciones)`);
  } catch (e) {
    codigo = 1;
    console.log(`\n${n} comprobaciones bien antes del error`);
    console.log('ERROR:', e.message, e.where ?? '', e.position ? '\n…' + sql.slice(Math.max(0, e.position - 300), Number(e.position) + 100) : '');
  }
  await c.end();
} finally {
  await bd.stop();
  // En Windows, Postgres tarda un momento en soltar la carpeta: se reintenta y, si sigue ocupada, no se tapa el resultado.
  try {
    rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });
  } catch {
    console.log(`(queda por borrar ${dir})`);
  }
}
process.exitCode = codigo;
