// Incluye el juego 3D (repo juegos-cuaderno-de-goma) dentro de este sitio, en /mundo/.
// Uso: `npm run mundo` o `node herramientas/incluir_mundo.mjs [ruta-del-repo-3d]`.
//
// Qué hace, en orden:
//   1. Compila el juego 3D con base /mundo/ en una carpeta temporal FUERA de su repo (así su
//      carpeta dist y su git no cambian). Le pasa solo valores públicos: la dirección del proyecto y
//      la clave publicable, tomadas del .env de la plataforma (la 3D las llama VITE_SUPABASE_URL y
//      VITE_SUPABASE_ANON_KEY). Nunca imprime la clave.
//   2. Si su prebuild regeneró public/juegos3d.json, lo avisa y lo restaura con git, de modo que el
//      repo 3D quede limpio (aquí no se hace commit en el repo 3D).
//   3. Revisa lo compilado: ningún archivo de más de 25 MB, sin mapas de código (.map) y sin claves
//      secretas (sb_secret_, service_role).
//   4. Borra public/mundo y copia ahí lo compilado.
// El service worker de este sitio no precarga /mundo/ (ver sw/sw.js y vite.config.ts): el juego 3D
// se descarga solo cuando alguien entra a /mundo/, así que la primera carga de la app no crece.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(fileURLToPath(import.meta.url), '..', '..');
const DESTINO = join(RAIZ, 'public', 'mundo');
const MAXIMO_ARCHIVO = 25 * 1024 * 1024;

const repo3d = resolve(process.argv[2] ?? join(RAIZ, '..', 'juegos-cuaderno-de-goma'));
if (!existsSync(join(repo3d, 'package.json'))) {
  console.error(`No encuentro el proyecto del juego 3D en ${repo3d}.`);
  process.exit(1);
}

/** Lee un .env sencillo (CLAVE=valor) sin imprimir nada. */
function leerEnv(ruta) {
  const salida = {};
  if (!existsSync(ruta)) return salida;
  for (const linea of readFileSync(ruta, 'utf8').split(/\r?\n/)) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/.exec(linea);
    if (m && !linea.trim().startsWith('#')) salida[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
  return salida;
}

const entorno = { ...leerEnv(join(RAIZ, '.env.production')), ...leerEnv(join(RAIZ, '.env')), ...process.env };
const url = entorno.VITE_SUPABASE_URL ?? '';
const clavePublica = entorno.VITE_SUPABASE_CLAVE_PUBLICA ?? '';
if (!url || !clavePublica) {
  console.error('Faltan VITE_SUPABASE_URL y VITE_SUPABASE_CLAVE_PUBLICA (en el .env de la plataforma).');
  process.exit(1);
}
if (/sb_secret_|service_role/.test(clavePublica)) {
  console.error('La clave configurada parece secreta. Solo se admite la publicable.');
  process.exit(1);
}

const compilado = mkdtempSync(join(tmpdir(), 'mundo-dist-'));
console.log(`Compilando el juego 3D con base /mundo/ en ${compilado} ...`);
const compilar = spawnSync(`npm run build -- --outDir "${compilado}" --emptyOutDir`, {
  cwd: repo3d,
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, VITE_BASE: '/mundo/', VITE_SUPABASE_URL: url, VITE_SUPABASE_ANON_KEY: clavePublica },
});
if (compilar.status !== 0) {
  console.error('La compilación del juego 3D falló.');
  process.exit(compilar.status ?? 1);
}

// El prebuild del 3D regenera su catálogo: si cambió, se avisa y se deja como estaba en su git.
const git = (...args) => spawnSync('git', args, { cwd: repo3d, encoding: 'utf8' });
const sucio = git('status', '--porcelain').stdout.split(/\r?\n/).filter(Boolean);
if (sucio.length) {
  console.warn('AVISO: la compilación cambió archivos en el repo 3D:\n' + sucio.join('\n'));
  for (const linea of sucio) {
    const archivo = linea.slice(3).trim();
    if (archivo === 'public/juegos3d.json') {
      git('checkout', '--', archivo);
      console.warn('  Restauré public/juegos3d.json (el compilado conserva el catálogo regenerado).');
    } else {
      console.warn(`  Revise a mano: ${archivo}`);
    }
  }
}

/** Todos los archivos bajo una carpeta, con ruta relativa y separador "/". */
function archivos(carpeta, raiz = carpeta) {
  return readdirSync(carpeta).flatMap((n) => {
    const ruta = join(carpeta, n);
    return statSync(ruta).isDirectory() ? archivos(ruta, raiz) : [relative(raiz, ruta).split(sep).join('/')];
  });
}

const todos = archivos(compilado);
const problemas = [];
let total = 0;
for (const f of todos) {
  const tam = statSync(join(compilado, f)).size;
  total += tam;
  if (tam > MAXIMO_ARCHIVO) problemas.push(`${f} pesa ${(tam / 1048576).toFixed(1)} MB (máximo 25 MB)`);
  if (/\.map$/i.test(f)) problemas.push(`${f} es un mapa de código`);
  if (/\.(js|css|html|json|txt|svg)$/i.test(f) && /sb_secret_|service_role/.test(readFileSync(join(compilado, f), 'utf8'))) {
    problemas.push(`${f} menciona una clave secreta`);
  }
}
if (!todos.includes('index.html')) problemas.push('falta index.html');
try {
  const cat = JSON.parse(readFileSync(join(compilado, 'juegos3d.json'), 'utf8'));
  if (!cat.version || !Array.isArray(cat.juegos) || !cat.juegos.length) problemas.push('juegos3d.json no tiene version y juegos');
  else console.log(`Catálogo: ${cat.juegos.length} juegos, base ${cat.base}.`);
} catch {
  problemas.push('falta juegos3d.json o no es JSON válido');
}
if (problemas.length) {
  console.error('No se copió nada. Problemas:\n- ' + problemas.join('\n- '));
  rmSync(compilado, { recursive: true, force: true });
  process.exit(1);
}

rmSync(DESTINO, { recursive: true, force: true });
cpSync(compilado, DESTINO, { recursive: true });
rmSync(compilado, { recursive: true, force: true });
console.log(`Listo: ${todos.length} archivos, ${(total / 1048576).toFixed(1)} MB en public/mundo/.`);
