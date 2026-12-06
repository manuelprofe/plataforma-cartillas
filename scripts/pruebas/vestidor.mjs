// Vestidor de la pelota: abrir desde el mapa, 6 diseños, guardar pelota y verla en el mapa,
// estela cerrada no se elige y abierta sí, toques de 56 px o más a 390 px y sin errores de consola.
// Uso: `npm run build`, luego `node scripts/pruebas/vestidor.mjs`.
import { chromium, servir, abrir, alMapa, foto, guardado, menorToque, conMisiones, FAROLES } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => {
  console.log(ok ? 'bien ' : 'FALLA', texto);
  if (!ok) fallos.push(texto);
};

const servidor = await servir();
const navegador = await chromium.launch();
try {
  // 1. 0 misiones a 390 px: 6 diseños, 2 estelas cerradas (signos y útiles), 2 abiertas (números y colores).
  {
    const { pagina, errores } = await abrir(navegador, { progreso: conMisiones([]) });
    await alMapa(pagina);

    const toqueUtiles = await menorToque(pagina, '.utiles button');
    comprobar(toqueUtiles >= 56, `útiles del mapa miden al menos 56 px (${Math.round(toqueUtiles)} px)`);

    await pagina.click('.utiles__vestidor');
    await pagina.waitForSelector('.vestidor', { timeout: 8000 });
    await pagina.waitForTimeout(400);
    await foto(pagina, 'vestidor-vacio-390');

    const disenos = await pagina.locator('.vestidor__pelota').count();
    comprobar(disenos === 6, `salen los 6 diseños de pelota (${disenos})`);

    const toquePelotas = await menorToque(pagina, '.vestidor__pelota');
    const toqueEstelas = await menorToque(pagina, '.estelas__una');
    const toqueVestidor = await menorToque(pagina, '.vestidor button');
    const sinDesborde = await pagina.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    comprobar(
      toqueVestidor >= 56 && sinDesborde,
      `toques del vestidor >= 56 px a 390 px (mínimo ${Math.round(toqueVestidor)} px: pelotas ${Math.round(toquePelotas)}, estelas ${Math.round(toqueEstelas)}, sin desborde ${sinDesborde})`,
    );

    const cerradas = await pagina.locator('.estelas__una.es-cerrada').count();
    comprobar(cerradas === 2, `con 0 misiones hay 2 estelas cerradas (${cerradas})`);

    // Tocar una estela cerrada no la elige ni la guarda en el progreso.
    const primeraCerrada = pagina.locator('.estelas__una.es-cerrada').first();
    await primeraCerrada.click();
    await pagina.waitForTimeout(250);
    const trasCerrada = await guardado(pagina);
    comprobar(
      !trasCerrada.estela && (await primeraCerrada.getAttribute('aria-pressed')) === 'false',
      `una estela cerrada no se puede elegir (estela guardada: ${trasCerrada.estela ?? 'ninguna'})`,
    );

    // Tocar una estela abierta sí la elige y la guarda.
    const abierta = pagina.locator('.estelas__una[aria-label="Estela de Chispas de colores"]');
    await abierta.click();
    await pagina.waitForTimeout(200);
    const trasAbierta = await guardado(pagina);
    comprobar(
      trasAbierta.estela === 'colores' && (await abierta.getAttribute('aria-pressed')) === 'true',
      `una estela abierta sí se elige (estela guardada: ${trasAbierta.estela})`,
    );

    // Tocar un diseño de pelota lo guarda en progreso.pelota y se refleja en el mapa.
    const basquet = pagina.locator('.vestidor__pelota[aria-label="Pelota de Básquet"]');
    await basquet.click();
    await pagina.waitForTimeout(300);
    await foto(pagina, 'vestidor-elegida-390');
    const trasPelota = await guardado(pagina);
    const vistaPrevia = await pagina.locator('.vestidor__pelota-escena .pelota__tira').getAttribute('src');
    comprobar(
      trasPelota.pelota === 'basquet' && /\/pelota\/basquet\.webp$/.test(vistaPrevia ?? ''),
      `al tocar Básquet se guarda en progreso.pelota (${trasPelota.pelota}) y actualiza la muestra (${vistaPrevia})`,
    );

    await pagina.click('.panel__cerrar');
    await pagina.waitForSelector('.vestidor', { state: 'detached' });
    await pagina.waitForTimeout(400);
    await foto(pagina, 'vestidor-mundo-390');

    const enMapa = await pagina.locator('.guia .pelota__tira').getAttribute('src');
    const enBoton = await pagina.locator('.utiles__vestidor img').getAttribute('src');
    comprobar(
      /\/pelota\/basquet\.webp$/.test(enMapa ?? '') && /\/pelota\/basquet-icono\.webp$/.test(enBoton ?? ''),
      `la pelota elegida se ve en el mapa (${enMapa}) y en el botón (${enBoton})`,
    );
    comprobar(errores.length === 0, `0 misiones sin errores de consola ${errores.join(' | ')}`);
    await pagina.context().close();
  }

  // 2. 4 misiones completadas a 390 px: todas las estelas abiertas y elegibles.
  {
    const { pagina, errores } = await abrir(navegador, { progreso: conMisiones(FAROLES.slice(0, 4)) });
    await alMapa(pagina);
    await pagina.click('.utiles__vestidor');
    await pagina.waitForSelector('.vestidor', { timeout: 8000 });
    await pagina.waitForTimeout(400);

    const cerradas = await pagina.locator('.estelas__una.es-cerrada').count();
    comprobar(cerradas === 0, `con 4 misiones todas las estelas están abiertas (cerradas: ${cerradas})`);

    await pagina.click('.estelas__una[aria-label="Estela de Útiles del salón"]');
    await pagina.click('.vestidor__pelota[aria-label="Pelota de Tenis"]');
    await pagina.waitForTimeout(300);
    await foto(pagina, 'vestidor-abiertas-390');
    const g = await guardado(pagina);
    comprobar(
      g.pelota === 'tenis' && g.estela === 'utiles',
      `con 4 misiones guarda pelota (${g.pelota}) y estela desbloqueada (${g.estela})`,
    );

    await pagina.click('.panel__cerrar');
    await pagina.waitForSelector('.vestidor', { state: 'detached' });
    await pagina.waitForTimeout(300);
    const enMapa = await pagina.locator('.guia .pelota__tira').getAttribute('src');
    comprobar(/\/pelota\/tenis\.webp$/.test(enMapa ?? ''), `en el mapa se ve la pelota de tenis (${enMapa})`);
    comprobar(errores.length === 0, `4 misiones sin errores de consola ${errores.join(' | ')}`);
    await pagina.context().close();
  }

  // 3. Todo abierto a 1280 × 800.
  {
    const { pagina, errores } = await abrir(navegador, { progreso: conMisiones(FAROLES), ancho: 1280, alto: 800 });
    await alMapa(pagina);
    await pagina.click('.utiles__vestidor');
    await pagina.waitForSelector('.vestidor', { timeout: 8000 });
    await pagina.waitForTimeout(400);
    await foto(pagina, 'vestidor-todo-1280');

    const disenos = await pagina.locator('.vestidor__pelota').count();
    const cerradas = await pagina.locator('.estelas__una.es-cerrada').count();
    comprobar(disenos === 6 && cerradas === 0, `1280 px: ${disenos} diseños y ${cerradas} estelas cerradas`);
    comprobar(errores.length === 0, `1280 px sin errores de consola ${errores.join(' | ')}`);
    await pagina.context().close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(fallos.length ? `\n${fallos.length} fallas` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
