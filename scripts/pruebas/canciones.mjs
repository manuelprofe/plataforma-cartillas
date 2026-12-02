// Canciones del niño (/canciones): botón en el mapa, lista de la cartilla, reproductor con la letra
// sincronizada (la línea que suena se enciende) y botones de 72 px o más, a 390 px.
// Uso: `npm run build`, luego `node scripts/pruebas/canciones.mjs`.
import { chromium, servir, abrir, alMapa, foto, menorToque, BASE_JUGADO } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };

const servidor = await servir();
const navegador = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
try {
  const { pagina, errores } = await abrir(navegador, { progreso: BASE_JUGADO });
  await alMapa(pagina);
  await pagina.waitForSelector('.boton-mapa--canciones', { timeout: 8000 });
  comprobar(await pagina.locator('.boton-mapa--canciones').isVisible(), 'el mapa trae el botón de canciones');
  await pagina.click('.boton-mapa--canciones');
  await pagina.waitForSelector('.cancion-tarjeta');
  comprobar(new URL(pagina.url()).pathname === '/canciones', 'la dirección es /canciones');
  comprobar((await pagina.locator('.cancion-tarjeta').count()) === 3, 'las 3 canciones de inglés 3');
  comprobar((await menorToque(pagina, '.cancion-tarjeta, .accion')) >= 72, 'tarjetas y volver de 72 px o más');
  comprobar(await pagina.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'lista sin desborde a 390');
  await foto(pagina, 'canciones-lista-390');

  await pagina.locator('.cancion-tarjeta').first().click();
  await pagina.waitForSelector('.canto-nino__linea');
  const lineas = await pagina.locator('.canto-nino__linea').count();
  comprobar(lineas > 5, `la letra completa a la vista (${lineas} líneas)`);
  comprobar((await pagina.locator('.canto-nino .en').count()) > 0, 'las palabras en inglés van destacadas');
  comprobar((await menorToque(pagina, '.mando')) >= 72, 'botones del reproductor de 72 px o más');
  // Cantar: al avanzar el audio se enciende una línea.
  await pagina.click('.mando--grande');
  await pagina.waitForFunction(() => document.querySelector('.canto-nino__linea--suena'), null, { timeout: 15000 });
  comprobar(true, 'al cantar se enciende la línea que suena');
  // Tocar una línea lleva la canción a ese punto y la enciende.
  await pagina.locator('.canto-nino__linea').nth(4).click();
  await pagina.waitForFunction(() => [...document.querySelectorAll('.canto-nino__linea')].indexOf(document.querySelector('.canto-nino__linea--suena')) >= 4, null, { timeout: 5000 });
  comprobar(true, 'tocar una línea salta a ella');
  await pagina.click('.mando[aria-label="Despacio"]');
  comprobar((await pagina.locator('.mando[aria-label="Despacio"]').getAttribute('aria-pressed')) === 'true', 'despacio queda marcado');
  comprobar(await pagina.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'reproductor sin desborde a 390');
  comprobar(!/undefined|null|NaN|\{|\}/.test(await pagina.locator('main').innerText()), 'nada técnico a la vista');
  await foto(pagina, 'canciones-sonando-390');

  // Volver: a la lista y luego al mapa.
  await pagina.getByRole('button', { name: 'Volver' }).click();
  await pagina.waitForSelector('.cancion-tarjeta');
  await pagina.getByRole('button', { name: 'Volver' }).click();
  await pagina.waitForSelector('.mundo', { timeout: 8000 });
  comprobar(new URL(pagina.url()).pathname === '/mapa', 'volver lleva al mapa');
  comprobar(errores.length === 0, `sin errores de consola ${errores.join(' | ')}`);
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(fallos.length ? `\n${fallos.length} fallas` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
