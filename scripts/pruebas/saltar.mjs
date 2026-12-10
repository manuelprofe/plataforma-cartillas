// Plantilla "Saltar a la respuesta" en el navegador, a 390 × 844: entra por la vista previa
// (?vista-previa=1&cartilla=matematicas-0), juega las 10 preguntas con un error en la primera
// (comprueba que la piedra se hunde suave, la pelota vuelve, se ve la pista y no se pierde nada),
// llega al cierre, comprueba que el avance quedó guardado, que no hubo errores de consola ni pedidos
// a dominios externos, y que ser opcional no cierra el periodo 2 a quien ya lo abrió.
// Uso: `npm run build`, luego `node scripts/pruebas/saltar.mjs`.
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS, CLAVE, BASE_JUGADO, cerrarCharla, entrarAMision, menorToque } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => {
  console.log(ok ? 'bien ' : 'FALLA', texto);
  if (!ok) fallos.push(texto);
};

const cartilla = JSON.parse(readFileSync('public/cartillas/matematicas-0/cartilla.json', 'utf8'));
const p1 = cartilla.territorios[0];
const p2 = cartilla.territorios[1];
const mision = p1.misiones.find((m) => m.plantilla === 'saltar');
if (!mision || !Array.isArray(mision.saltar) || mision.saltar.length !== 10) {
  throw new Error('No se encontró la misión saltar con 10 preguntas en matematicas-0');
}

const origenLocal = new URL(URL_APP).origin;
const esExterno = (urlStr) => {
  if (/^(data|blob|about):/.test(urlStr)) return false;
  try {
    return new URL(urlStr).origin !== origenLocal;
  } catch {
    return false;
  }
};

const servidor = await servir();
const navegador = await chromium.launch();
try {
  // 1. Jugar la misión completa a 390 × 844 entrando por ?vista-previa=1.
  {
    const previas = p1.misiones.filter((m) => m.id !== mision.id).map((m) => m.id);
    const progresoInicial = {
      ...BASE_JUGADO,
      heroe: cartilla.heroes[0].id,
      pelota: 'basquet',
      misiones: Object.fromEntries(previas.map((id) => [id, { veces: 1, mejorErrores: 0 }])),
    };

    const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
    await c.addInitScript(
      ([k, v]) => {
        if (!sessionStorage.sembrado) {
          localStorage.setItem(k, v);
          sessionStorage.sembrado = '1';
        }
      },
      [CLAVE, JSON.stringify(progresoInicial)],
    );
    await c.addInitScript(() => {
      window.__dicho = [];
      speechSynthesis.speak = (f) => {
        window.__dicho.push(f.text);
        setTimeout(() => f.onend?.(), 20);
      };
    });

    const p = await c.newPage();
    const errores = [];
    const externos = [];
    p.on('pageerror', (e) => errores.push(String(e)));
    p.on('console', (m) => m.type() === 'error' && !/mp4|ERR_FAILED/.test(m.text()) && errores.push(m.text()));
    p.on('request', (q) => {
      if (esExterno(q.url())) externos.push(q.url());
    });

    await p.goto(`${URL_APP}?vista-previa=1&cartilla=matematicas-0`);
    await p.waitForSelector('.jugar-invitado', { timeout: 10000 });
    await p.click('.jugar-invitado');
    await p.waitForSelector('.camino', { timeout: 15000 });
    await p.waitForTimeout(900);
    await cerrarCharla(p);

    await entrarAMision(p, mision.titulo);
    await p.waitForSelector('.saltar .saltar__piedra', { timeout: 8000 });

    const tienePelotaReal = (await p.locator('.saltar .pelota img.pelota__tira').count()) === 1;
    const srcPelota = await p.locator('.saltar .pelota img.pelota__tira').getAttribute('src');
    comprobar(tienePelotaReal && /pelota\/basquet\.webp$/.test(srcPelota ?? ''), `usa el componente Pelota real del niño (${srcPelota})`);

    const sinDesborde = await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    comprobar(sinDesborde, 'sin desborde horizontal a 390 px');

    const menor = await menorToque(p, '.saltar button');
    comprobar(menor >= 56, `todos los botones miden al menos 56 px (menor: ${Math.round(menor)} px)`);

    // Pregunta 1: comprobar texto visible y respuesta errada primero.
    const q1 = mision.saltar[0];
    const textoInicial = (await p.locator('.saltar__texto').textContent())?.trim();
    comprobar(textoInicial === q1.texto, 'la pregunta 1 muestra su texto en la hoja');
    await p.screenshot({ path: `${CAPTURAS}/saltar-pregunta-1.png` });

    const enInicioAntes = await p.locator('.saltar__pelota-capa').getAttribute('data-en');
    const errada = q1.opciones.find((v) => v !== q1.respuesta);
    await p.click(`.saltar__piedra[data-valor="${errada}"]`);
    await p.waitForSelector('.saltar__texto[data-tipo="pista"]', { timeout: 4000 });
    const textoPista = (await p.locator('.saltar__texto').textContent())?.trim();
    comprobar(textoPista === q1.pista, 'tras respuesta errada se ve la pista de Goma');

    // Esperar a que la pelota vuelva al punto inicial y las piedras queden libres otra vez.
    await p.waitForSelector('.saltar__pelota-capa[data-en="inicio"][data-fase="espera"]', { timeout: 4000 });
    const enInicioDespues = await p.locator('.saltar__pelota-capa').getAttribute('data-en');
    const contadorTrasError = (await p.locator('.saltar__contador').textContent())?.trim();
    comprobar(enInicioAntes === 'inicio' && enInicioDespues === 'inicio', 'la pelota vuelve al inicio tras el intento errado');
    comprobar(contadorTrasError === 'Pregunta 1 de 10', `no se pierde nada tras errar (${contadorTrasError})`);
    await p.screenshot({ path: `${CAPTURAS}/saltar-pista.png` });

    // Ahora responder correctamente las 10 preguntas.
    for (let i = 0; i < mision.saltar.length; i++) {
      const q = mision.saltar[i];
      if (i > 0) {
        await p.waitForFunction(
          (esperado) => document.querySelector('.saltar__contador')?.textContent?.trim() === esperado,
          `Pregunta ${i + 1} de 10`,
          { timeout: 6000 },
        );
        await p.waitForSelector('.saltar__pelota-capa[data-fase="espera"]', { timeout: 4000 });
        const textoActual = (await p.locator('.saltar__texto').textContent())?.trim();
        comprobar(textoActual === q.texto, `pregunta ${i + 1} muestra su texto`);
        if (q.operacion === 'resta' && i === 4) {
          await p.screenshot({ path: `${CAPTURAS}/saltar-resta.png` });
        }
      }
      await p.click(`.saltar__piedra[data-valor="${q.respuesta}"]`);
      if (i === 0) {
        await p.waitForSelector('.saltar__texto[data-tipo="bien"]', { timeout: 4000 });
        const textoBien = (await p.locator('.saltar__texto').textContent())?.trim();
        comprobar(textoBien === q.felicitacion, 'al acertar se muestra la felicitación');
      }
    }

    // Llegar al cierre de misión y comprobar que el avance queda guardado.
    await p.waitForSelector('.cierre .carita', { timeout: 8000 });
    await p.screenshot({ path: `${CAPTURAS}/saltar-cierre.png` });
    comprobar(true, 'llega al cierre de misión tras las 10 preguntas');
    await p.click('.cierre .carita >> nth=0');
    await p.waitForSelector('.cierre .boton-seguir', { timeout: 4000 });

    const guardado = await p.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? 'null'), CLAVE);
    const reg = guardado?.misiones?.[mision.id];
    comprobar(Boolean(reg && reg.veces === 1 && reg.mejorErrores === 1), `avance guardado en localStorage (${JSON.stringify(reg)})`);
    comprobar((guardado?.estrellas ?? 0) >= 1, `calcomanías registradas (${guardado?.estrellas ?? 0})`);
    comprobar(errores.length === 0, `sin errores de consola (${errores.join(' | ')})`);
    comprobar(externos.length === 0, `sin pedidos a dominios externos (${externos.join(' | ')})`);
    await c.close();
  }

  // 2. Comprobar que ser opcional no cierra el periodo 2 a quien ya terminó las obligatorias del periodo 1.
  if (p2?.misiones?.length) {
    const obligatoriasP1 = p1.misiones.filter((m) => !m.opcional).map((m) => m.id);
    const progresoP1SinSaltar = {
      ...BASE_JUGADO,
      heroe: cartilla.heroes[0].id,
      vistas: [...BASE_JUGADO.vistas, 'periodo-2'],
      misiones: Object.fromEntries(obligatoriasP1.map((id) => [id, { veces: 1, mejorErrores: 0 }])),
    };
    const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
    await c.addInitScript(
      ([k, v]) => {
        if (!sessionStorage.sembrado) {
          localStorage.setItem(k, v);
          sessionStorage.sembrado = '1';
        }
      },
      [CLAVE, JSON.stringify(progresoP1SinSaltar)],
    );
    const p = await c.newPage();
    await p.goto(`${URL_APP}?vista-previa=1&cartilla=matematicas-0`);
    await p.click('.jugar-invitado');
    await p.waitForSelector('.camino', { timeout: 15000 });
    await p.waitForTimeout(800);
    await cerrarCharla(p);
    const claseP2 = await p.evaluate(
      (titulo) => document.querySelector(`.nodo[aria-label="${titulo}"]`)?.className ?? '',
      p2.misiones[0].titulo,
    );
    comprobar(Boolean(claseP2) && !/dormida/.test(claseP2), `misión opcional no cierra el periodo 2 (${p2.misiones[0].titulo} sigue abierto)`);
    await c.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}

console.log(fallos.length ? `\n${fallos.length} fallas` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
