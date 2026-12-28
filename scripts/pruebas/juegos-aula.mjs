// Prueba en pantalla de los tres juegos nuevos de aula: El intruso, Semáforo express y ¿Qué falta en la secuencia?
// Uso: `npm run build`, luego `PUERTO=4328 node scripts/pruebas/juegos-aula.mjs`.
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => {
  console.log(ok ? 'bien ' : 'FALLA', texto);
  if (!ok) fallos.push(texto);
};
const url = (r) => new URL(r, URL_APP).href;
const minuscula = (t) => t.trim().toLowerCase();

/** Replica la conversión de comillas de src/comillas.ts para comparar textos con lo que pinta la app. */
function comillas(t) {
  if (!t.includes('"') || t.includes('<') || t.includes('="')) return t;
  return t.replace(/"([^"]+)"/g, (_, dentro) => `«${dentro.replace(/«/g, '“').replace(/»/g, '”')}»`);
}

async function fetchJson(ruta) {
  const r = await fetch(url(ruta));
  if (!r.ok) throw new Error(`HTTP ${r.status} al pedir ${ruta}`);
  return JSON.parse(await r.text(), (_, v) => (typeof v === 'string' ? comillas(v) : v));
}

function escaparRegex(texto) {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Comprueba si un texto de ayuda delata la respuesta (como palabra/frase completa, sin falsos positivos dentro de otra palabra). */
function contieneRespuesta(ayuda, respuesta) {
  const limpia = respuesta.trim().replace(/[.,;:!?¿¡]+$/g, '').trim();
  if (!limpia) return false;
  const re = new RegExp(`(?<![\\p{L}\\p{N}])${escaparRegex(limpia)}(?![\\p{L}\\p{N}])`, 'iu');
  return re.test(ayuda);
}

/** Carga palabras por nombre de tema y ejercicios de repaso (escoger/completar/ordenar) de una cartilla. */
const cacheDatos = new Map();
function cargarDatosCartilla(cartilla) {
  if (!cacheDatos.has(cartilla)) {
    cacheDatos.set(cartilla, (async () => {
      const indice = await fetchJson(`/cartillas/${cartilla}/materiales/indice.json`);
      const repasosCat = await fetchJson('/cartillas/repasos.json');
      const conRepaso = new Set(repasosCat[cartilla] ?? []);
      const palabrasPorTema = new Map();
      const semaforoEj = [];
      const secuenciasEj = [];
      const conArchivo = indice.temas.filter((t) => t.archivo);
      await Promise.all([
        ...conArchivo.map(async (t) => {
          const doc = await fetchJson(`/cartillas/${cartilla}/${t.archivo}`);
          const set = new Set((doc.palabras ?? []).filter((p) => p.en && p.imagen).map((p) => minuscula(p.en)));
          palabrasPorTema.set(t.nombre.trim(), set);
        }),
        ...conArchivo.filter((t) => conRepaso.has(t.id)).map(async (t) => {
          const rep = await fetchJson(`/cartillas/${cartilla}/repasos/${t.id}.json`);
          for (const e of rep.ejercicios ?? []) {
            if (e.tipo === 'escoger' || e.tipo === 'completar') {
              semaforoEj.push({
                tema: t.id,
                id: e.id,
                tipo: e.tipo,
                pregunta: (e.pregunta ?? '').trim(),
                frase: (e.frase ?? '').trim(),
                correctaTexto: (e.opciones?.[e.correcta]?.texto ?? '').trim(),
                pista: (e.pista ?? '').trim(),
              });
            } else if (e.tipo === 'ordenar' && (e.piezas?.length ?? 0) >= 4) {
              const piezas = e.piezas.map((p, i) => {
                const cara = e.caras?.[i];
                return (cara?.texto ?? (cara?.dibujo ? '' : p) ?? '').trim();
              });
              secuenciasEj.push({
                tema: t.id,
                id: e.id,
                pregunta: (e.pregunta ?? '').trim(),
                piezas,
                junto: Boolean(e.junto),
                pista: (e.pista ?? '').trim(),
                pista2: (e.pista2 ?? '').trim(),
              });
            }
          }
        }),
      ]);
      return { palabrasPorTema, semaforoEj, secuenciasEj };
    })());
  }
  return cacheDatos.get(cartilla);
}

/** Casos de prueba: al menos transición, 2.°/3.° y 5.°, cubriendo los 3 juegos en 390×844, 1280×720 y 1366×768. */
const CORRIDAS = [
  { cartilla: 'ingles-3', tema: 'escuela', ancho: 1366, alto: 768, juegos: ['intruso', 'semaforo', 'secuencia'], fotoPregunta: true, fotoAyuda: false },
  { cartilla: 'matematicas-0', tema: 'espacio', ancho: 1366, alto: 768, juegos: ['semaforo'], sin: ['intruso'], fotoPregunta: false, fotoAyuda: false },
  { cartilla: 'matematicas-2', tema: 'centenas', ancho: 1280, alto: 720, juegos: ['semaforo', 'secuencia'], sin: ['intruso'], fotoPregunta: true, fotoAyuda: false },
  { cartilla: 'espanol-5', tema: 'generos', ancho: 1280, alto: 720, juegos: ['semaforo', 'secuencia'], sin: ['intruso'], fotoPregunta: false, fotoAyuda: false },
  { cartilla: 'ingles-5', tema: 'rutinahora', ancho: 390, alto: 844, juegos: ['intruso', 'semaforo', 'secuencia'], fotoPregunta: true, fotoAyuda: true },
  { cartilla: 'matematicas-0', tema: 'espacio', ancho: 390, alto: 844, juegos: ['semaforo'], sin: ['intruso'], fotoPregunta: false, fotoAyuda: false },
  { cartilla: 'matematicas-0', tema: 'formas', ancho: 1366, alto: 768, juegos: ['intruso'], fotoPregunta: false, fotoAyuda: false },
  { cartilla: 'matematicas-2', tema: 'figuras', ancho: 1280, alto: 720, juegos: ['intruso'], fotoPregunta: false, fotoAyuda: false },
  { cartilla: 'espanol-3', tema: 'medios3', ancho: 390, alto: 844, juegos: ['intruso'], fotoPregunta: false, fotoAyuda: false },
  { cartilla: 'ingles-3', tema: 'numeros', ancho: 1024, alto: 768, juegos: ['intruso'], fotoPregunta: false, fotoAyuda: false },
  { cartilla: 'espanol-1', tema: 'mpsl', ancho: 1366, alto: 768, juegos: [], sin: ['intruso'], fotoPregunta: false, fotoAyuda: false },
  { cartilla: 'espanol-4', tema: 'tilde', ancho: 390, alto: 844, juegos: [], sin: ['intruso'], fotoPregunta: false, fotoAyuda: false },
];

const TITULOS = {
  intruso: 'El intruso',
  semaforo: 'Semáforo express',
  secuencia: '¿Qué falta en la secuencia?',
};

async function abrirMenu(nav, cartilla, tema, ancho, alto, id) {
  const c = await nav.newContext({ viewport: { width: ancho, height: alto }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const sesion = sesionAdulto('docente', { vence: Date.parse('2099-01-01'), perfil: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1' } });
  await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesion)]);
  await simularSupabase(c, async (u) => {
    if (u.pathname === '/rest/v1/rpc/mi_perfil') return { json: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1', activo: true } };
    return null;
  });
  const p = await c.newPage();
  p.on('pageerror', (e) => fallos.push(`${id}: error de página: ${e}`));
  await p.goto(url(`/proyectar?cartilla=${cartilla}`));
  await p.waitForSelector('.tarjeta-t');
  await p.goto(url(`/proyectar/${tema}`));
  await p.waitForSelector('.telon__menu');
  await p.waitForSelector('a.tarjeta-t--juego', { timeout: 15000 });
  return { c, p };
}

const tarjeta = (p, nombre) => p.locator('a.tarjeta-t--juego', { hasText: nombre });

/** Espera a que carguen las fuentes, todos los dibujos de .jp y el ajuste de useCabe. */
async function esperarPantalla(p) {
  await p.evaluate(async () => {
    await document.fonts?.ready;
  });
  await p.waitForFunction(
    () => [...document.querySelectorAll('.jp img')].every((img) => img.complete),
    null,
    { timeout: 10000 },
  );
  await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
}

/** Comprueba que nada se salga ni pida desplazarse, que los botones midan >= 48 px y que ningún dibujo esté roto. */
async function verificarPantalla(p, etiqueta) {
  await esperarPantalla(p);
  const m = await p.evaluate(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const doc = document.documentElement;
    const jp = document.querySelector('.jp');
    const panel = document.querySelector('.jp__panel');
    const problemas = [];
    if (doc.scrollWidth > vw + 1) problemas.push(`desborde horizontal doc (${doc.scrollWidth} > ${vw})`);
    if (doc.scrollHeight > vh + 1) problemas.push(`desborde vertical doc (${doc.scrollHeight} > ${vh})`);
    if (jp) {
      if (jp.scrollWidth > jp.clientWidth + 1) problemas.push(`scroll horizontal .jp (${jp.scrollWidth} > ${jp.clientWidth})`);
      if (jp.scrollHeight > jp.clientHeight + 1) problemas.push(`scroll vertical .jp (${jp.scrollHeight} > ${jp.clientHeight})`);
    }
    if (panel) {
      if (panel.scrollWidth > panel.clientWidth + 1) problemas.push(`recorte horizontal .jp__panel (${panel.scrollWidth} > ${panel.clientWidth})`);
      if (panel.scrollHeight > panel.clientHeight + 1) problemas.push(`recorte vertical .jp__panel (${panel.scrollHeight} > ${panel.clientHeight})`);
    }
    const visibles = [...document.querySelectorAll('.jp button, .jp a, .jp img, .jp h2, .jp p')].filter((el) => {
      if (!el.offsetParent || el.classList.contains('sr')) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
    for (const el of visibles) {
      const r = el.getBoundingClientRect();
      if (r.left < -1 || r.right > vw + 1 || r.top < -1 || r.bottom > vh + 1) {
        problemas.push(`fuera de pantalla ${el.tagName.toLowerCase()}.${el.className} [${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.right)},${Math.round(r.bottom)}] en ${vw}×${vh}`);
        break;
      }
    }
    const botones = [...document.querySelectorAll('.telon button, .telon a')].filter((b) => b.offsetParent);
    let menor = Infinity;
    let menorDesc = '';
    for (const b of botones) {
      const r = b.getBoundingClientRect();
      const lado = Math.min(r.width, r.height);
      if (lado < menor) {
        menor = lado;
        menorDesc = `${(b.innerText || b.getAttribute('aria-label') || b.className).trim().slice(0, 30)} (${Math.round(r.width)}×${Math.round(r.height)})`;
      }
    }
    const rotos = [...document.querySelectorAll('.jp img')]
      .filter((img) => !img.complete || !img.naturalWidth)
      .map((img) => img.getAttribute('src'));
    return { problemas, menor: Number.isFinite(menor) ? menor : 0, menorDesc, rotos };
  });
  comprobar(m.problemas.length === 0, `${etiqueta}: cabe entero sin desplazarse${m.problemas.length ? ` (${m.problemas.join('; ')})` : ''}`);
  comprobar(m.menor >= 48, `${etiqueta}: botones >= 48 px (${Math.round(m.menor)} px en ${m.menorDesc})`);
  comprobar(m.rotos.length === 0, `${etiqueta}: sin dibujos rotos${m.rotos.length ? ` (${m.rotos.join(', ')})` : ''}`);
}

async function volverAlMenu(p, etiqueta) {
  await p.waitForSelector('text=¡Muy bien, salón!', { timeout: 8000 });
  await verificarPantalla(p, `${etiqueta} cierre`);
  await p.getByRole('link', { name: 'Volver al menú del tema' }).click();
  await p.waitForSelector('.telon__menu');
  await p.waitForSelector('a.tarjeta-t--juego', { timeout: 15000 });
}

// ---------------------------------------------------------------- El intruso

async function jugarIntruso(p, datos, opts) {
  const { id, ancho, fotoPregunta, fotoAyuda } = opts;
  const tag = `${id} · intruso`;
  await tarjeta(p, TITULOS.intruso).first().click();
  await p.waitForSelector('.jp--portada');
  await verificarPantalla(p, `${tag} portada`);
  await p.getByRole('button', { name: 'Empezar' }).click();
  await p.waitForSelector('.jp--intruso .jp__cuadro');

  const totalMatch = /de\s+(\d+)/.exec(await p.locator('.jp__contador').innerText());
  const total = Number(totalMatch?.[1] ?? 0);
  comprobar(total === 5, `${tag}: 5 rondas (${total})`);

  for (let r = 0; r < total; r++) {
    await esperarPantalla(p);
    const cuadros = p.locator('.jp__cuadro');
    comprobar((await cuadros.count()) === 4, `${tag} r${r + 1}: 4 cuadros`);
    const nums = (await p.locator('.jp__cuadro .jp__num').allInnerTexts()).map((t) => t.trim());
    if (r === 0) comprobar(nums.join(',') === '1,2,3,4', `${tag}: cuadros numerados 1..4 (${nums.join(',')})`);

    if (r === 0) {
      await verificarPantalla(p, `${tag} pregunta`);
      if (fotoPregunta) await p.screenshot({ path: `${CAPTURAS}/aula-intruso-${ancho}.png` });
    } else {
      await verificarPantalla(p, `${tag} r${r + 1}`);
    }

    const temaTexto = (await p.locator('.jp__tema').innerText()).replace(/^Tema:\s*/i, '').trim();
    const delTema = datos.palabrasPorTema.get(temaTexto);
    comprobar(Boolean(delTema && delTema.size >= 3), `${tag} r${r + 1}: tema reconocido («${temaTexto}»)`);

    const textos = (await p.locator('.jp__cuadro strong').allInnerTexts()).map((t) => t.trim());
    const propiosIdx = [];
    const ajenosIdx = [];
    textos.forEach((t, i) => {
      if (delTema?.has(minuscula(t))) propiosIdx.push(i);
      else ajenosIdx.push(i);
    });
    comprobar(
      propiosIdx.length === 3 && ajenosIdx.length === 1,
      `${tag} r${r + 1}: 3 palabras del tema y 1 intruso fuera del tema (${textos.join(' | ')})`,
    );

    const intrusoIdx = ajenosIdx[0] ?? 0;
    const intrusoPalabra = textos[intrusoIdx] ?? '';

    if (r === 0) {
      // Primera equivocación: da primera ayuda sin decir la respuesta.
      await cuadros.nth(propiosIdx[0]).click();
      await esperarPantalla(p);
      const ayuda1 = (await p.locator('.jp__aviso').innerText()).trim();
      comprobar(ayuda1.length > 0 && (await p.locator('.jp__aviso--bien').count()) === 0, `${tag}: 1.ª equivocación da ayuda («${ayuda1}»)`);
      comprobar(!contieneRespuesta(ayuda1, intrusoPalabra), `${tag}: 1.ª ayuda no contiene la respuesta («${intrusoPalabra}»)`);
      await verificarPantalla(p, `${tag} ayuda 1`);
      if (fotoAyuda) await p.screenshot({ path: `${CAPTURAS}/aula-intruso-ayuda-${ancho}.png` });

      // Segunda equivocación: da otra ayuda distinta, descarta un cuadro del tema y no delata la respuesta.
      await cuadros.nth(propiosIdx[1]).click();
      await esperarPantalla(p);
      const ayuda2 = (await p.locator('.jp__aviso').innerText()).trim();
      comprobar(ayuda2.length > 0 && ayuda2 !== ayuda1 && (await p.locator('.jp__aviso--bien').count()) === 0, `${tag}: 2.ª equivocación da ayuda distinta («${ayuda2}»)`);
      comprobar(!contieneRespuesta(ayuda2, intrusoPalabra), `${tag}: 2.ª ayuda no contiene la respuesta («${intrusoPalabra}»)`);
      const descartados = await p.locator('.jp__cuadro--fuera').count();
      const intrusoDescartado = await cuadros.nth(intrusoIdx).evaluate((el) => el.classList.contains('jp__cuadro--fuera'));
      comprobar(descartados === 1 && !intrusoDescartado, `${tag}: 2.ª ayuda descarta 1 cuadro del tema y deja al intruso`);
      await verificarPantalla(p, `${tag} ayuda 2`);
    }

    // Acierto: tocar el intruso.
    await cuadros.nth(intrusoIdx).click();
    await p.waitForSelector('.jp__cuadro--bien');
    const avisoBien = (await p.locator('.jp__aviso--bien').innerText()).trim();
    comprobar(avisoBien.toLowerCase().includes(intrusoPalabra.toLowerCase()), `${tag} r${r + 1}: acierta con el intruso («${intrusoPalabra}»)`);
    if (r === 0) await verificarPantalla(p, `${tag} acierto`);

    if (r < total - 1) {
      await p.getByRole('button', { name: 'Seguir' }).click();
      await p.waitForFunction(
        (esperado) => document.querySelector('.jp__contador')?.textContent?.includes(esperado),
        `Ronda ${r + 2} de`,
      );
    } else {
      await p.getByRole('button', { name: 'Terminar el juego' }).click();
    }
  }

  await volverAlMenu(p, tag);
}

// ---------------------------------------------------------------- Semáforo express

async function jugarSemaforo(p, datos, opts) {
  const { id, ancho, fotoPregunta, fotoAyuda } = opts;
  const tag = `${id} · semaforo`;
  await tarjeta(p, TITULOS.semaforo).first().click();
  await p.waitForSelector('.jp--portada');
  await verificarPantalla(p, `${tag} portada`);
  await p.getByRole('button', { name: 'Empezar' }).click();
  await p.waitForSelector('.jp--semaforo .jp__vf-boton');

  const totalMatch = /de\s+(\d+)/.exec(await p.locator('.jp__contador').innerText());
  const total = Number(totalMatch?.[1] ?? 0);
  comprobar(total >= 3 && total <= 5, `${tag}: de 3 a 5 rondas, según lo que trae el tema (${total})`);

  const resultados = [];
  let probadoAyuda = false;

  for (let r = 0; r < total; r++) {
    await esperarPantalla(p);
    const btnSi = p.getByRole('button', { name: 'Verdadero' });
    const btnNo = p.getByRole('button', { name: 'Falso' });
    if (r === 0) {
      const iconos = await p.locator('.jp__vf-boton svg').count();
      comprobar(iconos === 2, `${tag}: botones Verdadero y Falso llevan ícono y palabra`);
      await verificarPantalla(p, `${tag} pregunta`);
      if (fotoPregunta) await p.screenshot({ path: `${CAPTURAS}/aula-semaforo-${ancho}.png` });
    } else {
      await verificarPantalla(p, `${tag} r${r + 1}`);
    }

    const enunciado = (await p.locator('.jp__enunciado').innerText()).trim();
    const ej = datos.semaforoEj.find((e) => e.pregunta === enunciado);
    const correctaTexto = ej?.correctaTexto ?? '';

    // Como verdades(5) nunca pone 3 iguales seguidas, tocar «Verdadero» falla al menos una vez en las rondas 1..3.
    await btnSi.click();
    await esperarPantalla(p);
    const acertoConSi = (await p.locator('.jp__aviso--bien').count()) > 0;

    if (acertoConSi) {
      resultados.push('verdadero');
    } else {
      if (!probadoAyuda) {
        const ayuda1 = (await p.locator('.jp__aviso').innerText()).trim();
        comprobar(ayuda1.length > 0, `${tag}: 1.ª equivocación da ayuda («${ayuda1}»)`);
        comprobar(
          !contieneRespuesta(ayuda1, 'falso') && !contieneRespuesta(ayuda1, 'verdadero') && (!correctaTexto || !contieneRespuesta(ayuda1, correctaTexto)),
          `${tag}: 1.ª ayuda no contiene la respuesta correcta`,
        );
        await verificarPantalla(p, `${tag} ayuda 1`);
        if (fotoAyuda) await p.screenshot({ path: `${CAPTURAS}/aula-semaforo-ayuda-${ancho}.png` });

        // Segunda equivocación: da otra ayuda distinta y sin la respuesta.
        await btnSi.click();
        await esperarPantalla(p);
        const ayuda2 = (await p.locator('.jp__aviso').innerText()).trim();
        comprobar(ayuda2.length > 0 && ayuda2 !== ayuda1 && (await p.locator('.jp__aviso--bien').count()) === 0, `${tag}: 2.ª equivocación da ayuda distinta («${ayuda2}»)`);
        comprobar(
          !contieneRespuesta(ayuda2, 'falso') && !contieneRespuesta(ayuda2, 'verdadero') && (!correctaTexto || !contieneRespuesta(ayuda2, correctaTexto)),
          `${tag}: 2.ª ayuda no contiene la respuesta correcta`,
        );
        await verificarPantalla(p, `${tag} ayuda 2`);
        probadoAyuda = true;
      }

      await btnNo.click();
      await p.waitForSelector('.jp__aviso--bien');
      resultados.push('falso');
    }

    const avisoBien = (await p.locator('.jp__aviso--bien').innerText()).trim().toLowerCase();
    const esperadoTexto = resultados[r] === 'verdadero' ? 'verdadero' : 'falso';
    comprobar(avisoBien.includes(esperadoTexto), `${tag} r${r + 1}: confirma ${esperadoTexto}`);
    if (r === 0) await verificarPantalla(p, `${tag} acierto`);

    if (r < total - 1) {
      await p.getByRole('button', { name: 'Seguir' }).click();
      await p.waitForFunction(
        (esperado) => document.querySelector('.jp__contador')?.textContent?.includes(esperado),
        `Pregunta ${r + 2} de`,
      );
    } else {
      await p.getByRole('button', { name: 'Terminar el juego' }).click();
    }
  }

  comprobar(probadoAyuda, `${tag}: se comprobaron las dos ayudas ante equivocaciones`);
  comprobar(
    resultados.includes('verdadero') && resultados.includes('falso'),
    `${tag}: salen verdaderos y falsos (${resultados.join(', ')})`,
  );
  const tresSeguidas = resultados.some((v, i) => i >= 2 && v === resultados[i - 1] && v === resultados[i - 2]);
  comprobar(!tresSeguidas, `${tag}: nunca más de dos iguales seguidas (${resultados.join(', ')})`);

  await volverAlMenu(p, tag);
}

// ---------------------------------------------------------------- ¿Qué falta en la secuencia?

async function jugarSecuencia(p, datos, opts) {
  const { id, ancho, fotoPregunta, fotoAyuda } = opts;
  const tag = `${id} · secuencia`;
  await tarjeta(p, TITULOS.secuencia).first().click();
  await p.waitForSelector('.jp--portada');
  await verificarPantalla(p, `${tag} portada`);
  await p.getByRole('button', { name: 'Empezar' }).click();
  await p.waitForSelector('.jp--secuencia .jp__opcion');

  const totalMatch = /de\s+(\d+)/.exec(await p.locator('.jp__contador').innerText());
  const total = Number(totalMatch?.[1] ?? 0);
  comprobar(total >= 1 && total <= 5, `${tag}: ${total} secuencia(s)`);

  let probadoAyuda = false;

  for (let s = 0; s < total; s++) {
    await esperarPantalla(p);
    if (s === 0) {
      await verificarPantalla(p, `${tag} pregunta`);
      if (fotoPregunta) await p.screenshot({ path: `${CAPTURAS}/aula-secuencia-${ancho}.png` });
    } else {
      await verificarPantalla(p, `${tag} s${s + 1}`);
    }

    const enunciado = (await p.locator('.jp__enunciado').innerText()).trim();
    const vistasIni = (await p.locator('.jp__sec .jp__pieza').allInnerTexts()).map((t) => t.trim());
    const secData = datos.secuenciasEj.find(
      (e) => e.pregunta === enunciado && e.piezas.slice(0, vistasIni.length).every((t, i) => minuscula(t) === minuscula(vistasIni[i])),
    );
    comprobar(Boolean(secData), `${tag} s${s + 1}: ejercicio encontrado («${enunciado}»)`);

    let paso = 0;
    while ((await p.locator('.jp__hueco').count()) > 0 && paso < 10) {
      await esperarPantalla(p);
      const vistas = (await p.locator('.jp__sec .jp__pieza').allInnerTexts()).map((t) => t.trim());
      const k = vistas.length;
      const botonesOp = p.locator('.jp__opciones .jp__opcion');
      const opTextos = (await botonesOp.allInnerTexts()).map((t) => t.trim());

      comprobar(
        opTextos.length === 3 && opTextos.every((t) => t.length > 0) && new Set(opTextos.map(minuscula)).size === 3,
        `${tag} s${s + 1} h${paso + 1}: 3 opciones con texto distinto (${opTextos.join(' | ')})`,
      );

      const esperada = secData.piezas[k];
      const coinciden = opTextos.map((t, i) => (minuscula(t) === minuscula(esperada) ? i : -1)).filter((i) => i >= 0);
      comprobar(
        coinciden.length === 1,
        `${tag} s${s + 1} h${paso + 1}: una sola opción es la que sigue («${esperada}»)`,
      );

      const buenaIdx = coinciden[0];
      const malasIdx = [0, 1, 2].filter((i) => i !== buenaIdx);

      if (!probadoAyuda) {
        // Primera equivocación: da primera ayuda sin decir la respuesta.
        await botonesOp.nth(malasIdx[0]).click();
        await esperarPantalla(p);
        const ayuda1 = (await p.locator('.jp__aviso').innerText()).trim();
        comprobar(ayuda1.length > 0 && (await p.locator('.jp__aviso--bien').count()) === 0, `${tag}: 1.ª equivocación da ayuda («${ayuda1}»)`);
        comprobar(!contieneRespuesta(ayuda1, esperada), `${tag}: 1.ª ayuda no contiene la respuesta («${esperada}»)`);
        await verificarPantalla(p, `${tag} ayuda 1`);
        if (fotoAyuda) await p.screenshot({ path: `${CAPTURAS}/aula-secuencia-ayuda-${ancho}.png` });

        // Segunda equivocación: da otra ayuda distinta sin decir la respuesta (y descarta una opción si no hay pista2).
        await botonesOp.nth(malasIdx[1]).click();
        await esperarPantalla(p);
        const ayuda2 = (await p.locator('.jp__aviso').innerText()).trim();
        comprobar(ayuda2.length > 0 && ayuda2 !== ayuda1 && (await p.locator('.jp__aviso--bien').count()) === 0, `${tag}: 2.ª equivocación da ayuda distinta («${ayuda2}»)`);
        comprobar(!contieneRespuesta(ayuda2, esperada), `${tag}: 2.ª ayuda no contiene la respuesta («${esperada}»)`);
        if (!secData.pista2) {
          const descartadas = await p.locator('.jp__opcion--fuera').count();
          const buenaDescartada = await botonesOp.nth(buenaIdx).evaluate((el) => el.classList.contains('jp__opcion--fuera'));
          comprobar(descartadas === 1 && !buenaDescartada, `${tag}: 2.ª ayuda descarta 1 opción equivocada`);
        }
        await verificarPantalla(p, `${tag} ayuda 2`);
        probadoAyuda = true;
      }

      // Acierto: tocar la pieza que sigue.
      await botonesOp.nth(buenaIdx).click();
      await p.waitForFunction((antes) => document.querySelectorAll('.jp__sec .jp__pieza').length > antes, k);
      await esperarPantalla(p);
      comprobar((await p.locator('.jp__aviso--bien').count()) === 1, `${tag} s${s + 1} h${paso + 1}: avanza al elegir «${esperada}»`);
      paso++;
    }

    const piezasFinal = (await p.locator('.jp__sec .jp__pieza').allInnerTexts()).map((t) => t.trim());
    comprobar(
      piezasFinal.length === secData.piezas.length && piezasFinal.every((t, i) => minuscula(t) === minuscula(secData.piezas[i])),
      `${tag} s${s + 1}: secuencia completa en orden (${piezasFinal.join(secData.junto ? '' : ' ')})`,
    );
    if (s === 0) await verificarPantalla(p, `${tag} completa`);

    if (s < total - 1) {
      await p.getByRole('button', { name: 'Seguir' }).click();
      await p.waitForFunction(
        (esperado) => document.querySelector('.jp__contador')?.textContent?.includes(esperado),
        `Secuencia ${s + 2} de`,
      );
    } else {
      await p.getByRole('button', { name: 'Terminar el juego' }).click();
    }
  }

  comprobar(probadoAyuda, `${tag}: se comprobaron las dos ayudas ante equivocaciones`);
  await volverAlMenu(p, tag);
}

// ---------------------------------------------------------------- Ejecución

const JUGADORES = {
  intruso: jugarIntruso,
  semaforo: jugarSemaforo,
  secuencia: jugarSecuencia,
};

async function correrCaso(nav, caso) {
  const id = `${caso.cartilla}/${caso.tema} (${caso.ancho}×${caso.alto})`;
  const datos = await cargarDatosCartilla(caso.cartilla);
  const { c, p } = await abrirMenu(nav, caso.cartilla, caso.tema, caso.ancho, caso.alto, id);
  try {
    const ofrecidos = await p.locator('a.tarjeta-t--juego .tarjeta-t__titulo').allInnerTexts();
    for (const juego of caso.sin ?? []) comprobar(!ofrecidos.includes(TITULOS[juego]), `${id}: no ofrece «${TITULOS[juego]}», que allí tendría respuestas dudosas`);
    for (const juego of caso.juegos) {
      const titulo = TITULOS[juego];
      const esta = ofrecidos.includes(titulo);
      comprobar(esta, `${id}: el menú ofrece «${titulo}»`);
      if (!esta) continue;
      await JUGADORES[juego](p, datos, {
        id,
        ancho: caso.ancho,
        fotoPregunta: caso.fotoPregunta,
        fotoAyuda: caso.fotoAyuda,
      });
    }
  } finally {
    await c.close();
  }
}

const servidor = await servir();
const nav = await chromium.launch();
try {
  // Tandas de 3 en paralelo: rápido (muy por debajo de 4 min) y sin saturar el navegador.
  await Promise.all(CORRIDAS.slice(0, 3).map((caso) => correrCaso(nav, caso)));
  for (let i = 3; i < CORRIDAS.length; i += 3) await Promise.all(CORRIDAS.slice(i, i + 3).map((caso) => correrCaso(nav, caso)));
} finally {
  await nav.close();
  servidor.kill();
}

if (fallos.length) {
  console.log(`\n${fallos.length} fallo(s):\n- ${fallos.join('\n- ')}`);
  process.exit(1);
}
console.log('Juegos de aula (Intruso, Semáforo y Secuencia): todo bien.');
