// «Jugar» lleva al niño directo a su grado en el mundo 3D, sin preguntarle otra vez quién es.
// Uso: `npm run build`, luego `PUERTO=4361 node scripts/pruebas/entrada-mundo.mjs`.
import { chromium, servir, URL_APP, CAPTURAS, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, t) => { console.log(ok ? 'bien ' : 'FALLA', t); if (!ok) fallos.push(t); };
const url = (r) => new URL(r, URL_APP).href;
const RUIDO = /Failed to load resource|ERR_|GPU stall|WebGL|GL Driver|swiftshader|THREE/i;
const nino = (id, cartilla, apodo = 'Ana') => ({ id, apodo, avatar: 'tavi', grupo: 'A', cartilla, materias: [cartilla], codigo: 'ABCDE', tareas: [] });
const ANA = '00000000-0000-0000-0000-00000000aaaa';
const LUIS = '00000000-0000-0000-0000-00000000bbbb';
const servidor = await servir();
// Un navegador por escena: varios mundos 3D en uno solo se quitan la tarjeta gráfica entre sí.
const navs = [];

async function abrir(guardado, ancho = 390) {
  const nav = await chromium.launch();
  navs.push(nav);
  const c = await nav.newContext({ viewport: { width: ancho, height: ancho > 700 ? 720 : 844 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  await simularSupabase(c);
  await c.addInitScript((g) => { if (!sessionStorage.sembrado) { sessionStorage.sembrado = '1'; for (const [k, v] of Object.entries(g)) localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); } }, guardado);
  const p = await c.newPage();
  p.setDefaultTimeout(25000);
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !RUIDO.test(m.text()) && errores.push(m.text()));
  return { c, p, errores };
}
const bienvenida = (p) => p.getByText('Explorar libremente').count();
const casa = (p) => p.getByRole('button', { name: 'Volver a mi casa' });

try {
  await Promise.all([
    // 1. De la casa al mundo y de vuelta. El aparato es de antes: no tenía anotado al niño activo.
    (async () => {
      const { c, p, errores } = await abrir({ pc_perfiles_v1: [nino(ANA, 'espanol-3')], cuaderno_goma_v2_grade_tercero: [], cuaderno_goma_v2_grade_tercero_wardrobe: { color: 'verde', pattern: 'lisa', face: 'alegre', trail: 'none' } });
      await p.goto(url('/familia'));
      await p.getByText('Jugar', { exact: true }).first().click();
      await p.waitForURL(/\/mundo\//);
      await casa(p).waitFor();
      await p.waitForFunction((k) => localStorage.getItem(k) !== null, `cuaderno_goma_v2_code_plataforma-${ANA}_periodos_v4`);
      comprobar((await bienvenida(p)) === 0, '«Jugar» entra directo, sin pantalla de inicio');
      const l = await p.evaluate(() => ({ ...localStorage }));
      comprobar(/"verde"/.test(l[`cuaderno_goma_v2_code_plataforma-${ANA}_wardrobe`] ?? ''), 'conserva la pelota que ya tenía en este aparato');
      comprobar((await p.getByRole('button', { name: /Cambiar grado/ }).count()) === 0, 'el niño no cambia de grado');
      const cajas = await p.locator('header button').evaluateAll((b) => b.map((x) => x.getBoundingClientRect()).map((r) => [r.left, r.right, r.height]));
      comprobar(cajas.every(([a, b, h]) => a >= 0 && b <= 390 && h >= 56) && cajas.every(([a], i) => !i || a >= cajas[i - 1][1]), `los botones de arriba caben sin montarse (${cajas.length})`);
      await p.waitForTimeout(2500);
      await p.screenshot({ path: `${CAPTURAS}/entrada-nino-390.png` });
      await casa(p).click();
      await p.locator('.casa__tarjeta--tareas').waitFor();
      comprobar(true, 'la casita lo devuelve a su casa');
      comprobar(!errores.length, `sin errores (${errores.join(' | ')})`);
      await c.close();
    })(),
    // 2. Dos niños en el mismo aparato: entra el activo, a su grado, y no hereda el avance suelto.
    (async () => {
      const { c, p } = await abrir({ pc_perfiles_v1: [nino(ANA, 'espanol-3'), nino(LUIS, 'matematicas-0', 'Luis')], pc_nino_activo_v1: LUIS, cuaderno_goma_v2_grade_transicion_wardrobe: { color: 'verde' } }, 1280);
      await p.goto(url('/mundo/'));
      await casa(p).waitFor();
      await p.waitForFunction((k) => localStorage.getItem(k) !== null, `cuaderno_goma_v2_code_plataforma-${LUIS}_periodos_v4`);
      const l = await p.evaluate(() => ({ ...localStorage }));
      comprobar(!Object.keys(l).some((k) => k.includes(ANA) && k.startsWith('cuaderno_goma')) && !/"verde"/.test(l[`cuaderno_goma_v2_code_plataforma-${LUIS}_wardrobe`] ?? ''), 'con dos niños entra el activo y no hereda avance ajeno');
      await p.waitForTimeout(2500);
      await p.screenshot({ path: `${CAPTURAS}/entrada-nino-1280.png` });
      await c.close();
    })(),
    // 3. El docente (?libre=1) elige grado aunque en el aparato haya entrado un niño; sin tarjeta, la entrada es la de la plataforma.
    (async () => {
      const { c, p } = await abrir({ pc_perfiles_v1: [nino(ANA, 'espanol-3')], pc_nino_activo_v1: ANA });
      await p.goto(url('/mundo/?libre=1'));
      await p.getByText('Explorar libremente').waitFor();
      comprobar((await casa(p).count()) === 0, 'el docente ve la elección de grado');
      await p.screenshot({ path: `${CAPTURAS}/entrada-libre-390.png` });
      await p.getByText('Explorar libremente').click();
      await p.getByText('Quinto', { exact: false }).first().click();
      await p.getByRole('button', { name: /Cambiar grado/ }).waitFor();
      comprobar(true, 'y entra al grado que escogió');
      await c.close();
    })(),
    (async () => {
      const { c, p } = await abrir({});
      await p.goto(url('/mundo/'));
      await p.getByText('Soy estudiante').click();
      await p.locator('.acceso--estudiante').waitFor();
      comprobar(new URL(p.url()).pathname === '/', '«Soy estudiante» lleva al inicio único, sin códigos de ejemplo');
      await c.close();
    })(),
  ]);
} catch (e) { comprobar(false, e.message.split('\n').slice(0, 3).join(' ')); } finally { await Promise.all(navs.map((n) => n.close())); servidor.kill?.(); }
console.log(fallos.length ? `\n${fallos.length} FALLAS` : '\nEntrada al mundo 3D: todo bien');
process.exit(fallos.length ? 1 : 0);
