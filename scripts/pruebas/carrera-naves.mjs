// Carrera de naves: partida completa de 4 equipos hasta Marte en 1280×720, ayudas, avances 2/1/0,
// sin preguntas repetidas antes de acabar el mazo, sin desborde en los cinco tamaños y cero errores en consola.
// Uso: `npm run build`, luego `PUERTO=4328 node scripts/pruebas/carrera-naves.mjs`.
import { chromium, servir, URL_APP, CAPTURAS } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => {
  console.log(ok ? 'bien ' : 'FALLA', texto);
  if (!ok) fallos.push(texto);
};
const url = (r) => new URL(r, URL_APP).href;

const NAVES = ['Nave roja', 'Nave azul', 'Nave verde', 'Nave morada'];
const MARCAS = ['sol', 'hoja', 'gota'];
const TAMANOS = [
  [1280, 720],
  [1920, 1080],
  [1024, 600],
  [390, 844],
  [844, 390],
];

const servidor = await servir();
const nav = await chromium.launch();
const contexto = await nav.newContext({ viewport: { width: 1280, height: 720 }, serviceWorkers: 'block' });
const p = await contexto.newPage();

const erroresConsola = [];
p.on('pageerror', (e) => erroresConsola.push(`pageerror: ${e}`));
p.on('console', (m) => {
  if (m.type() === 'error') erroresConsola.push(`console.error: ${m.text()}`);
});

const leerPosiciones = () =>
  p.evaluate(() => [...document.querySelectorAll('.nv__nave')].map((el) => Number(el.getAttribute('data-planeta'))));

/** Lo que se sale de la tarjeta de la pregunta, o letra encogida a menos del 3 % del alto (13 px en celular). */
const cortado = () =>
  p.evaluate(() => {
    const t = document.querySelector('.nv__tarjeta-pregunta');
    if (!t) return null;
    const c = t.getBoundingClientRect();
    const fuera = [...t.querySelectorAll('.nv__pregunta, .nv__frase, .nv__dibujos img, .nv__opcion, .nv__opcion-texto')].filter((e) => {
      const r = e.getBoundingClientRect();
      return r.top < c.top - 1 || r.bottom > c.bottom + 1 || r.left < c.left - 1 || r.right > c.right + 1;
    });
    const z = Number(getComputedStyle(t).getPropertyValue('--z')) || 1;
    const chica = [...t.querySelectorAll('.nv__pregunta, .nv__frase, .nv__opcion')].map((e) => parseFloat(getComputedStyle(e).fontSize) * z);
    const minimo = innerWidth < 900 ? 13 : innerHeight * 0.03;
    if (!fuera.length && Math.min(...chica) >= minimo) return null;
    return `${t.dataset.pregunta} en ${innerWidth}×${innerHeight}: ${fuera.map((e) => e.className).join(', ')} letra ${Math.min(...chica).toFixed(1)}`;
  });

const elegir = (equipo, opcion) => p.getByRole('button', { name: `${NAVES[equipo]}: ${MARCAS[opcion]}` }).click();

try {
  // 1. Entrada desde /proyectar y verificación de que sin ?prueba=1 no se expone data-correcta.
  await p.goto(url('/proyectar'));
  await p.waitForSelector('a.nv__acceso', { timeout: 15000 });
  const enlaceNaves = p.locator('a.nv__acceso');
  comprobar((await enlaceNaves.innerText()).includes('Naves por equipos'), 'entrada: tarjeta de Naves por equipos en /proyectar');
  await enlaceNaves.click();
  await p.waitForURL('**/proyectar/carrera-naves');
  await p.waitForSelector('.nv__tema-btn');
  await p.locator('.nv__tema-btn').first().click();
  await p.getByRole('button', { name: '¡A volar!' }).click();
  await p.waitForSelector('.nv__tarjeta-pregunta');
  const sinPrueba = await p.locator('.nv__tarjeta-pregunta').getAttribute('data-correcta');
  comprobar(sinPrueba === null, 'sin ?prueba=1 no aparece data-correcta');

  // 2. Partida de prueba con ?prueba=1 en 1280×720.
  await p.goto(url('/proyectar/carrera-naves?prueba=1'));
  await p.waitForSelector('.nv__tema-btn');
  const btnVolar = p.getByRole('button', { name: '¡A volar!' });
  comprobar(await btnVolar.isDisabled(), 'preparar: ¡A volar! apagado antes de elegir tema');
  comprobar(
    (await p.locator('.nv__materia-btn[aria-pressed="true"]').innerText()).includes('Matemáticas'),
    'preparar: Matemáticas viene seleccionada por defecto',
  );
  comprobar(
    (await p.locator('.nv__equipo-opt[aria-pressed="true"]').innerText()).trim().startsWith('4'),
    'preparar: 4 equipos vienen seleccionados por defecto',
  );

  await p.locator('.nv__tema-btn').first().click();
  await btnVolar.click();
  await p.waitForSelector('.nv__tarjeta-pregunta');

  // 3. Sin desborde horizontal ni vertical en los cinco tamaños durante el juego.
  for (const [w, h] of TAMANOS) {
    await p.setViewportSize({ width: w, height: h });
    await p.waitForTimeout(250);
    const medidas = await p.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      iw: window.innerWidth,
      sh: document.documentElement.scrollHeight,
      ih: window.innerHeight,
    }));
    const cabe = medidas.sw <= medidas.iw + 1 && medidas.sh <= medidas.ih + 1;
    comprobar(
      cabe,
      `sin desborde en ${w}×${h} (scroll ${medidas.sw}×${medidas.sh} vs vista ${medidas.iw}×${medidas.ih})`,
    );
    if (w === 1280 || w === 390) {
      await p.screenshot({ path: `${CAPTURAS}/carrera-naves-${w}x${h}.png` });
    }
  }
  await p.setViewportSize({ width: 1280, height: 720 });
  await p.waitForTimeout(200);

  // 4. Jugar 4 equipos hasta Marte:
  //    Equipo 0 (roja): acierta siempre (+2)
  //    Equipo 1 (azul): acierta tras la primera ayuda (+1)
  //    Equipo 2 (verde): nunca acierta (+0)
  //    Equipo 3 (morada): alterna (+2 en rondas pares, +0 en impares)
  const vistas = new Set();
  let repetidasAntesDeAcabar = 0;
  let ayudoSinResaltar = true;
  let ayudasDistintas = true;
  let avancesCorrectos = true;
  let rondas = 0;
  let gano = false;

  for (let r = 0; r < 16; r++) {
    const zona = p.locator('.nv__tarjeta-pregunta');
    await zona.waitFor({ state: 'visible', timeout: 10000 });
    const correcta = Number(await zona.getAttribute('data-correcta'));
    const pregId = (await zona.getAttribute('data-pregunta')) ?? (await p.locator('.nv__pregunta').innerText());
    if (vistas.has(pregId)) repetidasAntesDeAcabar++;
    vistas.add(pregId);
    rondas++;

    const mala1 = (correcta + 1) % 3;
    const mala2 = (correcta + 2) % 3;

    // Primera revisión: equipo 0 acierta, 1 falla, 2 falla, 3 alterna.
    await elegir(0, correcta);
    await elegir(1, mala1);
    await elegir(2, mala2);
    await elegir(3, r % 2 === 0 ? correcta : mala1);
    await p.getByRole('button', { name: 'Revisar' }).click();

    // Debe salir ayuda 1 y ninguna tarjeta resaltada.
    await p.waitForSelector('[data-ayuda="1"]', { timeout: 5000 });
    const ayuda1 = (await p.locator('.nv__ayuda-texto').innerText()).trim();
    if ((await p.locator('.nv__opcion--correcta').count()) !== 0) ayudoSinResaltar = false;

    // Segunda revisión: equipo 1 cambia a la correcta; equipo 2 sigue fallando.
    await elegir(1, correcta);
    await p.getByRole('button', { name: 'Revisar' }).click();

    // Debe salir ayuda 2, distinta de la 1, y ninguna tarjeta resaltada.
    await p.waitForSelector('[data-ayuda="2"]', { timeout: 5000 });
    const ayuda2 = (await p.locator('.nv__ayuda-texto').innerText()).trim();
    if (!ayuda1 || !ayuda2 || ayuda1 === ayuda2) ayudasDistintas = false;
    if ((await p.locator('.nv__opcion--correcta').count()) !== 0) ayudoSinResaltar = false;

    // Tercera revisión: muestra la respuesta resaltada.
    await p.getByRole('button', { name: 'Revisar' }).click();
    await p.waitForSelector('.nv__opcion--correcta', { timeout: 5000 });

    const antes = await leerPosiciones();
    await p.getByRole('button', { name: '¡Despegar!' }).click();

    // Espera a que termine el vuelo y llegue la siguiente pregunta (distinta) o el cierre en Marte.
    await p.waitForFunction(
      (anterior) => {
        if (document.querySelector('.nv--llegada')) return true;
        const z = document.querySelector('.nv__tarjeta-pregunta');
        return Boolean(z && z.getAttribute('data-pregunta') !== anterior);
      },
      pregId,
      { timeout: 10000 },
    );
    if (await p.locator('.nv--llegada').count()) {
      gano = true;
      break;
    }

    const despues = await leerPosiciones();
    const esp0 = Math.min(15, antes[0] + 2);
    const esp1 = Math.min(15, antes[1] + 1);
    const esp2 = antes[2];
    const esp3 = r % 2 === 0 ? Math.min(15, antes[3] + 2) : antes[3];
    if (despues[0] !== esp0 || despues[1] !== esp1 || despues[2] !== esp2 || despues[3] !== esp3) {
      avancesCorrectos = false;
      comprobar(false, `ronda ${r + 1}: avances esperados [${esp0},${esp1},${esp2},${esp3}], recibidos [${despues.join(',')}]`);
    }
  }

  comprobar(ayudoSinResaltar, 'con fallas sale la ayuda y no se resalta ninguna tarjeta');
  comprobar(ayudasDistintas, 'las dos ayudas son distintas en todas las rondas');
  comprobar(avancesCorrectos, 'las naves avanzan 2, 1 y 0 planetas según corresponde');
  comprobar(repetidasAntesDeAcabar === 0, `no se repitió ninguna pregunta en las ${rondas} rondas del mazo`);
  comprobar(gano, `la carrera llegó a Marte en ${rondas} rondas`);

  if (gano) {
    const tituloFin = await p.locator('.nv__llegada-tit').innerText();
    comprobar(
      tituloFin.includes('¡La nave roja llegó primero a Marte!'),
      `ganador esperado en el cierre («${tituloFin}»)`,
    );
    comprobar((await p.locator('.nv__marte-nave').count()) === 4, 'todas las naves aterrizaron en Marte');
    await p.screenshot({ path: `${CAPTURAS}/carrera-naves-llegada.png` });
  }

  // 5. Español trae dibujos y frases largas: nada se corta ni se encoge en ningún tamaño.
  const cortadas = [];
  await p.goto(url('/proyectar/carrera-naves?prueba=1'));
  await p.locator('.nv__materia-btn').nth(1).click();
  await p.waitForTimeout(400);
  await p.locator('.nv__tema-btn').first().click();
  await btnVolar.click();
  for (let r = 0; r < 7; r++) {
    const zona = p.locator('.nv__tarjeta-pregunta');
    await zona.waitFor({ state: 'visible' });
    for (const [w, h] of TAMANOS) {
      await p.setViewportSize({ width: w, height: h });
      await p.waitForTimeout(180);
      const x = await cortado();
      if (x) cortadas.push(x);
    }
    await p.setViewportSize({ width: 1280, height: 720 });
    const correcta = Number(await zona.getAttribute('data-correcta'));
    const id = await zona.getAttribute('data-pregunta');
    for (let i = 0; i < 4; i++) await elegir(i, correcta);
    await p.getByRole('button', { name: 'Revisar' }).click();
    await p.getByRole('button', { name: '¡Despegar!' }).click();
    await p.waitForFunction((a) => document.querySelector('.nv__tarjeta-pregunta')?.dataset.pregunta !== a && (document.querySelector('.nv__tarjeta-pregunta') || document.querySelector('.nv--llegada')), id);
  }
  comprobar(cortadas.length === 0, `Español: ninguna pregunta cortada ni con letra chica${cortadas.length ? `\n   ${cortadas.join('\n   ')}` : ''}`);

  comprobar(erroresConsola.length === 0, `cero errores en la consola (${erroresConsola.length})`);
  if (erroresConsola.length > 0) console.log(erroresConsola.join('\n'));
} finally {
  await contexto.close();
  await nav.close();
  servidor.kill();
}

if (fallos.length) {
  console.log(`\n${fallos.length} fallo(s).`);
  process.exit(1);
}
console.log('Carrera de naves: todo bien.');
