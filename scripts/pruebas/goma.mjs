// Goma acompaña: frase del día en Inicio y "Pregúntale a Goma" (árbol de preguntas, buscador,
// sugerencias de la pantalla), a 390 y 1280. Uso: `npm run build`, luego `node scripts/pruebas/goma.mjs`.
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const url = (r) => new URL(r, URL_APP).href;

// El árbol no tiene ramas rotas.
const g = JSON.parse(readFileSync(new URL('../../public/goma/guia.json', import.meta.url)));
const rotas = Object.entries(g.nodos).flatMap(([id, n]) => n.siguientes.filter((s) => !g.nodos[s]).map((s) => `${id}→${s}`)).concat(g.temas.flatMap((t) => t.inicio.filter((s) => !g.nodos[s])));
comprobar(rotas.length === 0, `el árbol no tiene ramas rotas ${rotas.join(' ')}`);
comprobar(Object.values(g.nodos).every((n) => n.siguientes.length >= 1 && n.siguientes.length <= 3), 'cada respuesta ofrece de 1 a 3 preguntas siguientes');

const servidor = await servir();
const navegador = await chromium.launch();
try {
  for (const ancho of [390, 1280]) {
    const c = await navegador.newContext({ viewport: { width: ancho, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
    await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente'))]);
    await simularSupabase(c);
    const p = await c.newPage();
    const errores = [];
    p.on('pageerror', (e) => errores.push(String(e)));
    await p.goto(url('/docente'));
    // Desde el rediseño de Hoy (16 dic) la «frase del día» salió de Inicio; Goma vive solo en su botón flotante.
    await p.waitForSelector('main');
    comprobar((await p.locator('.frase-goma').count()) === 0, `${ancho}: Inicio ya no trae la frase del día`);
    await p.goto(url('/docente/grupos'));
    // Botón redondo de 56 px con etiqueta accesible, arrastrable con memoria y sin tapar la barra de abajo.
    // Desde el rediseño de Goma (16 dic) en celular (< 1024 px) vive en un botón de la barra superior; el botón flotante y arrastrable
    // solo queda en pantalla ancha, si el panel aún lo monta.
    const btn = p.locator('.goma-barra-btn:visible, .goma-boton:visible').first();
    await btn.waitFor({ state: 'visible' });
    const flotante = (await p.locator('.goma-boton:visible').count()) > 0;
    const lado = await btn.evaluate((el) => { const r = el.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), label: el.getAttribute('aria-label') }; });
    comprobar(lado.w >= 44 && lado.h >= 44 && lado.label === 'Pregúntale a Goma', `${ancho}: botón de Goma de toque grande con etiqueta accesible (${JSON.stringify(lado)})`);
    if (flotante) {
    const infoBtn = await btn.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      return { w: Math.round(r.width), h: Math.round(r.height), label: el.getAttribute('aria-label'), radio: parseFloat(s.borderTopLeftRadius) };
    });
    comprobar(infoBtn.w === 56 && infoBtn.h === 56 && infoBtn.label === 'Pregúntale a Goma' && infoBtn.radio >= 28, `${ancho}: botón de Goma redondo 56 px con etiqueta accesible (${JSON.stringify(infoBtn)})`);

    const box0 = await btn.boundingBox();
    // Arrastrar hacia el borde izquierdo y abajo (en celular no debe tapar la barra de pestañas).
    await p.mouse.move(box0.x + box0.width / 2, box0.y + box0.height / 2);
    await p.mouse.down();
    await p.mouse.move(70, ancho < 1024 ? 820 : 260, { steps: 12 });
    await p.mouse.up();
    await p.waitForTimeout(260);
    comprobar((await p.locator('.goma-guia').count()) === 0, `${ancho}: arrastrar el botón de Goma no abre el globo`);
    const boxTras = await btn.boundingBox();
    const pestanasBox = ancho < 1024 ? await p.locator('nav.pestanas').boundingBox() : null;
    const noTapaAbajo = !pestanasBox || boxTras.y + boxTras.height <= pestanasBox.y + 1;
    comprobar(boxTras.x <= 24 && noTapaAbajo, `${ancho}: al soltar se pega al borde más cercano (x=${Math.round(boxTras.x)}) sin tapar la barra de abajo`);

    // Recargar y comprobar que recuerda su posición en el aparato.
    await p.reload();
    await p.waitForSelector('.goma-boton');
    await p.waitForTimeout(200);
    const boxRecarga = await p.locator('.goma-boton').boundingBox();
    comprobar(
      Math.abs(boxRecarga.x - boxTras.x) <= 2 && Math.abs(boxRecarga.y - boxTras.y) <= 4,
      `${ancho}: al recargar recuerda su posición (${Math.round(boxRecarga.x)}, ${Math.round(boxRecarga.y)})`,
    );
    }

    await btn.click();
    await p.waitForSelector('.goma-guia .goma-temas');
    const aqui = await p.locator('.goma-preguntas button').allInnerTexts();
    comprobar(aqui.some((t) => /grupo|autorización|entran/i.test(t)), `${ancho}: sugiere preguntas de la pantalla de grupos (${aqui.join(' | ')})`);
    await p.locator('.goma-temas button', { hasText: 'Manejo de grupo' }).click();
    await p.locator('.goma-preguntas button', { hasText: 'participen todos' }).click();
    await p.waitForSelector('.goma-respuesta h3');
    comprobar((await p.locator('.goma-respuesta h3').innerText()).includes('participen'), `${ancho}: abre la respuesta`);
    const sig = await p.locator('.goma-respuesta .goma-preguntas button').count();
    comprobar(sig >= 1 && sig <= 3, `${ancho}: la respuesta ofrece ${sig} preguntas siguientes`);
    await p.locator('.goma-respuesta .goma-preguntas button').first().click();
    await p.locator('.goma-volver').click();
    comprobar((await p.locator('.goma-respuesta h3').innerText()).includes('participen'), `${ancho}: Volver regresa a la pregunta anterior`);
    await p.fill('.goma-guia__buscar input', 'imprimir tarjetas');
    await p.waitForTimeout(100);
    comprobar((await p.locator('.goma-preguntas button').count()) > 0, `${ancho}: el buscador encuentra preguntas`);
    await p.fill('.goma-guia__buscar input', 'tímidos');
    await p.waitForTimeout(100);
    comprobar((await p.locator('.goma-preguntas button').first().innerText()).includes('tímidos'), `${ancho}: busca sin importar tildes y ordena por parecido`);
    comprobar(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `${ancho}: sin desborde`);
    await p.screenshot({ path: `${CAPTURAS}/goma-${ancho}.png` });
    await p.keyboard.press('Escape');
    comprobar((await p.locator('.goma-guia').count()) === 0, `${ancho}: Escape cierra`);
    comprobar(errores.length === 0, `${ancho}: sin errores ${errores.join(' | ')}`);
    await c.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(fallos.length ? `\n${fallos.length} fallas` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
