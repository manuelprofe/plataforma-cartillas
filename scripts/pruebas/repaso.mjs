// Repaso (elegir, completar, ordenar y unir): datos bien armados, recorrido completo en el telón y en el
// celular del niño, con y sin errores. Uso: `npm run build`, luego `node scripts/pruebas/repaso.mjs`.
import { existsSync, readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const json = (r) => JSON.parse(readFileSync(r, 'utf8'));

// ---------------------------------------------------------------- Datos
const catalogo = json('public/cartillas/repasos.json');
// Un dibujo vale si está su archivo o si ya tiene versión propia a color, que es la que se muestra
const aColor = json('src/dibujosColor.json');
const hayDibujo = (paq, d) => existsSync(paq + d) || existsSync(`public/fichas/dibujos/color/${aColor[d.replace(/^.*\//, '').replace(/\.\w+$/, '')]}.webp`);
for (const [cartilla, temas] of Object.entries(catalogo)) for (const tema of temas) {
  const paq = `public/cartillas/${cartilla}/`;
  const { ejercicios } = json(`${paq}repasos/${tema}.json`);
  const palabras = (t) => t.replace(/[¿?¡!.,:]/g, '').trim().split(/\s+/).length;
  const malos = ejercicios.filter((e) => {
    const dibujos = [...(e.dibujos ?? []), ...(e.opciones ?? []).flatMap((o) => o.dibujos ?? []), ...(e.parejas ?? []).flatMap((p) => [p.dibujo, p.dibujoB])].filter(Boolean);
    const opciones = !e.opciones || (e.opciones.length >= 2 && e.opciones.length <= 4 && e.opciones[e.correcta] && e.opciones.every((o) => o.texto || (o.dibujos && o.voz)));
    return !(opciones && dibujos.every((d) => hayDibujo(paq, d)) && palabras(e.pregunta) <= 10 && palabras(e.pista) <= 10 && e.habilidad && (e.tipo !== 'completar' || e.frase.split('___').length === 2));
  });
  comprobar(new Set(ejercicios.map((e) => e.id)).size === ejercicios.length && malos.length === 0, `${cartilla}/${tema}: ${ejercicios.length} ejercicios bien armados ${malos.map((e) => e.id)}`);
}

// ---------------------------------------------------------------- Navegador
const datos = json('public/cartillas/espanol-3/repasos/oracion.json').ejercicios;
const servidor = await servir();
const navegador = await chromium.launch();

async function recorrer(nombre, ruta, ancho, alto, conErrores) {
  const pagina = await navegador.newPage({ viewport: { width: ancho, height: alto }, hasTouch: true });
  const errores = [];
  pagina.on('pageerror', (e) => errores.push(e.message));
  pagina.on('console', (m) => m.type() === 'error' && errores.push(m.text()));
  if (ruta.startsWith('/proyectar')) {
    await pagina.goto(new URL('/proyectar/oracion?cartilla=espanol-3', URL_APP).href);
    await pagina.locator('a.tarjeta-t', { hasText: 'Repaso' }).click();
  } else if (nombre === 'nino') {
    // El camino del niño: su casa, «Lo que aprendo», la materia y «Repasar».
    await pagina.goto(new URL('/familia', URL_APP).href);
    await pagina.click('.casa__tarjeta--aprendo');
    await pagina.click('.aprendo__materias button:has-text("Español")');
    await pagina.click('[aria-label="Periodo 2"]');
    await pagina.locator('.aprendo__repasar').first().waitFor();
    await pagina.waitForTimeout(400);
    comprobar((await pagina.locator('.aprendo__estado--si').count()) === 0, 'Lo que aprendo: sin repasar nada, ningún tema sale como practicado');
    comprobar(await pagina.evaluate(() => document.documentElement.scrollWidth <= innerWidth && Math.min(...[...document.querySelectorAll('.aprendo button, .aprendo a')].map((b) => Math.min(b.offsetHeight, b.offsetWidth))) >= 48), 'Lo que aprendo: sin desborde y con toques de 48 px o más');
    await pagina.screenshot({ path: `${CAPTURAS}/aprendo-390.png`, fullPage: true });
    await pagina.click('.aprendo__repasar[href*="/repasar/espanol-3/oracion"]');
    await pagina.locator('.rep h2').waitFor();
    await pagina.click('.rep__cerrar');
    await pagina.locator('.aprendo__materias button[aria-pressed="true"]:has-text("Español")').waitFor();
    comprobar(await pagina.locator('[aria-label="Periodo 2"]').getAttribute('aria-pressed') === 'true', 'la X saca del repaso y vuelve a Lo que aprendo, en la misma materia y periodo');
    await pagina.click('.aprendo__repasar[href*="/repasar/espanol-3/oracion"]');
  } else await pagina.goto(new URL(ruta, URL_APP).href);

  const vistos = [];
  const cortes = [];
  const medir = async (id) => {
    const corte = await pagina.evaluate(() => {
      const r = document.querySelector('.rep');
      const botones = [...document.querySelectorAll('.rep button, .rep__pie button')];
      return {
        baja: r.scrollHeight - r.clientHeight,
        ancho: Math.max(document.documentElement.scrollWidth, r.offsetWidth) - innerWidth,
        fuera: botones.filter((b) => { const c = b.getBoundingClientRect(); return c.right > innerWidth + 1 || c.left < -1 || c.bottom > innerHeight + 1; }).length,
        chicos: botones.filter((b) => !b.disabled && (b.offsetHeight < 48 || b.offsetWidth < 48)).length,
        textos: botones.filter((b) => b.scrollWidth > b.clientWidth + 2).length,
      };
    });
    if (corte.baja > 1 || corte.ancho > 0 || corte.fuera || corte.chicos || corte.textos) cortes.push([id, corte]);
  };
  let resto = conErrores ? 2 : 0;
  for (let n = 0; n < 30; n++) {
    await pagina.locator('.rep h2').waitFor();
    if (await pagina.locator('.rep--fin').count()) break;
    // Se reconoce el ejercicio por su pregunta y sus respuestas.
    const texto = await pagina.locator('.rep').innerText();
    const ej = datos.find((e) => texto.includes(e.pregunta) && [...(e.opciones ?? []).map((o) => o.texto), ...(e.piezas ?? []), ...(e.parejas ?? []).map((p) => p.b)].every((t) => texto.includes(t)));
    vistos.push(ej.id);
    await pagina.waitForTimeout(280);
    await pagina.screenshot({ path: `${CAPTURAS}/repaso-${nombre}-${String(n).padStart(2, '0')}.png` });
    await medir(ej.id);
    const errar = resto > 0 && (n === 0 || n === 2);
    if (ej.opciones) {
      if (errar) { await pagina.locator(`[data-op="${(ej.correcta + 1) % ej.opciones.length}"]`).click(); resto--; }
      await pagina.locator(`[data-op="${ej.correcta}"]`).click();
    } else if (ej.piezas) {
      if (errar) {
        resto--;
        for (const k of ej.piezas.map((_, i) => i).reverse()) await pagina.locator(`[data-pieza="${k}"]`).click();
        await pagina.waitForTimeout(280);
        await pagina.screenshot({ path: `${CAPTURAS}/repaso-${nombre}-error.png` });
      }
      for (let k = 0; k < ej.piezas.length; k++) if (await pagina.locator(`[data-pieza="${k}"]`).isEnabled()) await pagina.locator(`[data-pieza="${k}"]`).click();
    } else for (let k = 0; k < ej.parejas.length; k++) {
      await pagina.locator(`[data-a="${k}"]`).click();
      await pagina.locator(`[data-b="${k}"]`).click();
    }
    await pagina.locator('.rep__btn--si').waitFor();
    await pagina.waitForTimeout(320);
    await pagina.screenshot({ path: `${CAPTURAS}/repaso-${nombre}-${String(n).padStart(2, '0')}si.png` });
    await medir(`${ej.id} (resuelto)`);
    await pagina.locator('.rep__btn--si').click();
  }
  comprobar(await pagina.locator('.rep__guia').evaluate((i) => i.decode().then(() => i.naturalWidth > 0, () => false)), `${nombre}: Goma sale celebrando`);
  await pagina.waitForTimeout(300);
  await pagina.screenshot({ path: `${CAPTURAS}/repaso-${nombre}-fin.png` });
  comprobar(await pagina.getByText('¡Repaso terminado!').isVisible(), `${nombre}: llega al final (${vistos.length} pantallas)`);
  comprobar(vistos.length === datos.length + (conErrores ? 2 : 0), `${nombre}: lo que costó vuelve una vez al final`);
  comprobar(cortes.length === 0, `${nombre}: todo cabe sin bajar ni cortarse ${JSON.stringify(cortes)}`);
  comprobar((await pagina.getByText('Para volver a ver').count()) === (conErrores && ruta.startsWith('/proyectar') ? 1 : 0), `${nombre}: el resumen solo sale al grupo y si algo costó`);
  if (nombre === 'nino') {
    await pagina.getByText('Salir', { exact: true }).click();
    await pagina.locator('.aprendo__estado--si').waitFor();
    comprobar((await pagina.locator('.aprendo__tema--practicado').innerText()).includes('La oración'), 'al terminar, solo ese tema queda como «Ya lo practiqué»');
    await pagina.screenshot({ path: `${CAPTURAS}/aprendo-practicado-390.png` });
  }
  comprobar(errores.length === 0, `${nombre}: sin errores de consola ${errores}`);
  await pagina.close();
}

async function teclado() {
  const pagina = await navegador.newPage({ viewport: { width: 1366, height: 768 } });
  await pagina.goto(new URL('/proyectar/oracion/repaso?cartilla=espanol-3', URL_APP).href);
  await pagina.locator('[data-op]').first().waitFor();
  await pagina.keyboard.press('p');
  comprobar(await pagina.getByText(datos[0].pista).isVisible(), 'teclado: P muestra la pista');
  const puesto = await pagina.locator('[data-op]').evaluateAll((l, c) => l.findIndex((b) => b.dataset.op === String(c)), datos[0].correcta);
  await pagina.keyboard.press(String(puesto + 1));
  comprobar(await pagina.locator('.rep__pie--bien').isVisible(), 'teclado: el número elige la tarjeta');
  await pagina.keyboard.press('ArrowRight');
  comprobar(await pagina.getByText(datos[1].pregunta).isVisible(), 'teclado: la flecha pasa a la siguiente');
  await pagina.close();
}

try {
  await Promise.all([
    recorrer('telon', '/proyectar', 1280, 720, true),
    recorrer('telon-viejo', '/proyectar', 1024, 768, false),
    recorrer('nino', '/repasar/espanol-3/oracion', 390, 844, true),
    recorrer('nino-chico', '/repasar/espanol-3/oracion', 360, 640, false),
    teclado(),
  ]);
} finally {
  await navegador.close();
  servidor.kill?.();
}
console.log(fallos.length ? `\n${fallos.length} fallas` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
