// Materiales del docente: datos del paquete, plantilla (pantalla a 390 px), proyectar (1366 × 768,
// 1024 × 768 y 844 × 390, sin sesión), impresión a PDF (carta y media carta) y canciones con la
// letra sincronizada. Uso: `npm run build`, luego `node scripts/pruebas/materiales.mjs`.
// Las capturas y los PDF quedan en CAPTURAS (por omisión /tmp/capturas-cartillas).
import { readFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase, paginasPdf, textoPdf } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const url = (r) => new URL(r, URL_APP).href;
const PAQ = 'public/cartillas/ingles-3/';
// Un dibujo de Gemini basta con su nombre en las dos listas: a color en pantalla y en línea en papel.
const [COLOR, LINEA] = ['src/dibujosColor.json', 'src/materiales/dibujosPropios.json'].map((r) => JSON.parse(readFileSync(r, 'utf8')));
const DIBUJADO = (i) => { const n = i.replace(/^iconos\/|\.svg$/g, ''); return !!(COLOR[n] && LINEA[n]); };
const json = (r) => JSON.parse(readFileSync(PAQ + r, 'utf8'));
const foto = (p, n) => p.screenshot({ path: `${CAPTURAS}/mat-${n}.png` });

// ---------------------------------------------------------------- 1. Datos (sin navegador)

const cartilla = json('cartilla.json');
const indice = json('materiales/indice.json');
const md = (t) => readFileSync(`docs/pedagogia/materiales/${t}.md`, 'utf8').replace(/\r\n/g, '\n');
const TEMAS = { escuela: 'escuela', colores: 'colores', numeros: 'numeros' };
const docs = Object.fromEntries(Object.keys(TEMAS).map((t) => [t, json(`materiales/${t}.json`)]));
const todosLosBloques = (d) => d.materiales.flatMap((m) => m.bloques);

comprobar(indice.temas.length === 15 && ['cuerpo', 'familia', 'hora'].every((t) => indice.temas.find((x) => x.id === t)?.estado === 'listo'), 'el índice trae los 15 temas del año; cuerpo, familia y hora ya con sus materiales');
for (const [t, d] of Object.entries(docs)) {
  const tipos = d.materiales.map((m) => m.id.replace(`${t}-`, ''));
  comprobar(['guia', 'planeador-1', 'planeador-2', 'laminas', 'ficha-1', 'ficha-2', 'decir', 'prueba', 'casa'].every((x) => tipos.includes(x)), `${t}: guía, 2 planeadores, láminas, 2 fichas, decir, prueba y nota para la casa`);
  const palabras = todosLosBloques(d).filter((b) => b.tipo === 'palabra');
  comprobar(palabras.length > 0 && palabras.every((b) => b.audio && Object.values(cartilla.voz.en).includes(b.audio) && existsSync(PAQ + b.audio)), `${t}: toda palabra usa un audio del índice voz de cartilla.json`);
  const imgs = JSON.stringify(d).match(/(?:iconos|materiales)\/[\w.\-]+\.(?:svg|webp)/g) ?? [];
  comprobar(imgs.every((i) => DIBUJADO(i) || existsSync(PAQ + i)), `${t}: todas las imágenes nombradas existen (${new Set(imgs).size})`);
  const items = todosLosBloques(d).filter((b) => b.tipo === 'item-prueba');
  const claveMd = /### Clave del docente[^\n]*\n\n([^.]+)\./.exec(md(t))?.[1];
  comprobar(items.length === 6 && items.map((i) => i.respuesta).join(', ') === claveMd, `${t}: 6 ítems de prueba y la clave coincide con el .md (${claveMd})`);
  const guion = todosLosBloques(d).find((b) => b.tipo === 'guion')?.texto ?? '';
  comprobar(md(t).replace(/\*\*/g, '').includes(guion.replace(/\*\*/g, '').slice(0, 60)), `${t}: el guion de la ficha sale del .md`);
}
const idCanciones = ['colores', 'numeros', 'cuerpo'].map((t) => json(`materiales/${t}-cancion.json`));
comprobar(idCanciones.every((c) => c.bloques[0].lineas.length > 10 && existsSync(PAQ + c.bloques[0].audio)), 'las 3 canciones (colores, números, cuerpo) tienen letra y audio');
comprobar(indice.temas.find((t) => t.id === 'cuerpo').estado === 'listo' && indice.temas.find((t) => t.id === 'cuerpo').materiales.some((m) => m.tipo === 'cancion'), 'cuerpo trae sus materiales y conserva su canción');
const swFuente = readFileSync('dist/sw.js', 'utf8');
comprobar(!/materiales\/|canciones\//.test(swFuente.split('"cartillas"')[0]) && !/assets\/(Material|Proyectar|Adultos)-/.test(swFuente.split('"cartillas"')[0]), 'el service worker del niño no instala materiales, canciones ni el código de la plantilla');
comprobar(!/materiales/.test(readFileSync(PAQ + 'cartilla.json', 'utf8')), 'cartilla.json (lo que baja el niño) no nombra materiales; sí sus canciones (ficha canciones-nino.md)');

// ---------------------------------------------------------------- 2. Navegador

const servidor = await servir();
const navegador = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
const errores = [];

async function docente(ancho, alto) {
  const c = await navegador.newContext({ viewport: { width: ancho, height: alto }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
  await c.addInitScript(([k, v]) => { localStorage.setItem(k, v); }, [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe Prueba', colegio_id: 'c1' } }))]);
  await simularSupabase(c, (u, q) => {
    if (u.pathname === '/rest/v1/grupos' && q.method() === 'GET') return { json: [{ id: 'g1', nombre: '3B', grado: '3°', colegio_id: 'c1', codigo: 'K7M2P' }] };
    if (u.pathname === '/rest/v1/rpc/mis_codigos') return { json: [{ grupo_id: 'g1', codigo: 'K7M2P' }] };
    if (u.pathname === '/rest/v1/estudiantes') return { json: [] };
    return null;
  });
  const p = await c.newPage();
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !/404|ERR_FAILED|sin simular/.test(m.text()) && errores.push(m.text()));
  await p.addInitScript(() => { window.print = () => { window.__imprimio = (window.__imprimio ?? 0) + 1; }; });
  return { c, p };
}
const sinDesborde = (p) => p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
const menorToque = (p, sel) => p.evaluate((s) => Math.min(...[...document.querySelectorAll(s)].filter((b) => b.offsetParent).map((b) => { const r = b.getBoundingClientRect(); return Math.min(r.width, r.height); })), sel);

try {
  // ---- Docente a 390 px
  {
    const { c, p } = await docente(390, 844);
    await p.goto(url('/docente'));
    // Desde el rediseño de Hoy (E19/E20) la clase que sigue es la tarjeta «Sigue ahora» con «Abrir clase».
    await p.waitForSelector('.hoy-sigue__cta:has-text("Abrir clase")');
    comprobar(true, 'Inicio: «Sigue ahora» muestra la clase con su botón «Abrir clase»');
    await foto(p, 'inicio-390');

    await p.goto(url('/docente/planear'));
    // Planear se rediseñó: materias, grados y periodos con las unidades del Pensum (ya no «Temas de la cartilla» ni «Todo el año»).
    await p.waitForSelector('h1:has-text("Planear")');
    comprobar((await p.locator('.pestanas [aria-current="page"]').innerText()) === 'Planear', 'en Planear y Materiales la pestaña activa es Planear');
    await foto(p, 'planear-390');

    await p.goto(url('/docente/planear/colores'));
    await p.waitForSelector('.plan-guion');
    comprobar((await p.locator('.plan-guion').count()) === 1, 'en celular el plan abre en el guion corto, una clase a la vez');
    await p.getByRole('button', { name: 'Formato completo' }).click();
    // Se muestra una clase a la vez: se revisa la segunda y se vuelve a la primera.
    const deClase = async () => [await p.locator('.plan-fila').count(), await p.locator('.plan-fase').allTextContents(), await p.locator('.plan-ref th', { hasText: 'DBA' }).count(), await p.locator('a.plan-recurso').count()];
    const clases = p.locator('.plan-clases button');
    comprobar((await clases.count()) === 2 && (await menorToque(p, '.plan-clases button')) >= 48, 'el plan ofrece sus dos clases en botones de 48 px');
    const c1 = await deClase();
    await clases.nth(1).click();
    if (await p.locator('.plan-guion').count()) await p.getByRole('button', { name: 'Formato completo' }).click();
    const c2 = await deClase();
    const cancionC2 = p.locator('a.plan-recurso', { hasText: 'canción' });
    const hrefCancion = (await cancionC2.count()) ? await cancionC2.first().getAttribute('href') : null;
    await clases.nth(0).click();
    if (await p.locator('.plan-guion').count()) await p.getByRole('button', { name: 'Formato completo' }).click();
    comprobar(c1[0] === 5 && c2[0] === 5, `Plan de colores: 5 + 5 pasos en cuadrícula, las transiciones van en la duración (${c1[0]} + ${c2[0]})`);
    const momentosClase = [...c1[1], ...c2[1]];
    comprobar(momentosClase.join(',') === 'Inicio,Desarrollo,Cierre,Inicio,Desarrollo,Cierre', `cada clase separa inicio, desarrollo y cierre (${momentosClase.join(', ')})`);
    const cab = await p.locator('.plan-cab').first().innerText();
    comprobar(['Institución', 'Docente', 'Área', 'Grado', 'Grupo', 'Fecha', 'Tema', 'Duración', 'Clase'].every((x) => cab.includes(x)) && cab.includes('Colores') && cab.includes('55 min'), 'encabezado del formato con tema y duración');
    comprobar(c1[2] >= 1 && c2[2] >= 1, 'filas de DBA y estándares en cada planeador');
    comprobar(c1[3] + c2[3] >= 8, 'cada paso abre sus recursos (láminas, fichas, prueba, canción)');
    const enC1 = p.locator('a.plan-recurso', { hasText: 'canción' });
    const cancion = (await enC1.count()) ? await enC1.first().getAttribute('href') : hrefCancion;
    comprobar(cancion === '/proyectar/colores/colores-cancion', `la canción se proyecta de una vez desde su paso (${cancion})`);
    const laminas = p.locator('a.plan-recurso', { hasText: 'láminas' }).first();
    comprobar((await laminas.getAttribute('href')) === '/proyectar/colores/colores-laminas', 'las láminas se proyectan de una vez desde su paso');
    const ficha = p.locator('a.plan-recurso', { hasText: 'Imprimir ficha 1' }).first();
    comprobar((await ficha.getAttribute('href')) === '/docente/temas/colores/colores-ficha-1', 'la ficha abre su hoja para imprimir');
    comprobar((await menorToque(p, 'a.plan-recurso')) >= 48, 'botones de recurso de 48 px o más');
    comprobar(await sinDesborde(p), 'plan de colores sin desborde horizontal a 390');
    await p.screenshot({ path: `${CAPTURAS}/plan-colores-390.png`, fullPage: true });

    // Materiales por tema
    await p.goto(url('/docente/temas/colores'));
    await p.waitForSelector('.fila');
    const lista = await p.locator('.panel:has(.fila)').first().locator('.fila').evaluateAll((f) => f.map((x) => x.innerText.replace(/\n/g, ' | ')));
    comprobar(lista.length === 11 && lista.every((t) => !t.includes('Aquí irá')), `colores: 11 filas, ninguna "Aquí irá" (${lista.length})`);
    await foto(p, 'colores-materiales-390');
    await p.goto(url('/docente/temas/cuerpo'));
    await p.waitForSelector('.fila');
    const cuerpo = await p.$$eval('.panel .fila', (f) => f.map((x) => x.innerText));
    comprobar(cuerpo.filter((t) => t.includes('Aquí irá')).length === 0 && cuerpo.some((t) => t.includes('Canción')), 'cuerpo: sin "Aquí irá" y con su canción');
    await foto(p, 'cuerpo-materiales-390');
    await p.goto(url('/docente/temas/cuerpo/cuerpo-guia'));
    await p.waitForSelector('.mat-pantalla h1');
    comprobar((await p.locator('[data-hueco]').count()) === 0 && !(await p.getByRole('button', { name: 'Imprimir' }).isDisabled()), 'guía de cuerpo: con contenido e Imprimir activo');

    // Ficha en pantalla
    for (const [id, nombre] of [['colores-ficha-2', 'ficha-colores-2'], ['numeros-ficha-2', 'ficha-numeros-2'], ['escuela-ficha-1', 'ficha-escuela-1'], ['colores-prueba', 'prueba-colores'], ['numeros-laminas', 'laminas-numeros'], ['colores-guia', 'guia-colores'], ['colores-decir', 'decir-colores'], ['colores-casa', 'casa-colores']]) {
      await p.goto(url(`/docente/temas/${id.split('-')[0]}/${id}`));
      await p.waitForSelector('.mat-pantalla h1');
      comprobar(await sinDesborde(p), `${id}: sin desborde horizontal a 390`);
      await foto(p, `${nombre}-390`);
    }
    await p.goto(url('/docente/temas/colores/colores-ficha-1'));
    await p.waitForSelector('.mat-pantalla h1');
    comprobar((await p.locator('.mat-pantalla [data-hueco]').count()) === 0 && (await p.locator('.mat-pantalla img').evaluateAll((l) => l.filter((i) => /objetos\/(globo|camiseta|flor|pez|casa)\.webp$/.test(i.src)).length)) === 5, 'ficha 1 de colores: los 5 contornos para colorear, sin hueco');
    await foto(p, 'ficha-colores-1-390');
    comprobar((await menorToque(p, '.mat-acciones .boton, .mat-oir')) >= 48, 'botones de la ficha de 48 px o más');

    // ---- Impresión
    // Ficha: dos copias en media carta, sin guion ni clave
    await p.emulateMedia({ media: 'print' });
    await p.emulateMedia({ media: 'screen' });
    await p.getByRole('button', { name: 'Imprimir' }).click();
    await p.getByRole('button', { name: /Hoja de la pareja/ }).click();
    await p.waitForFunction(() => window.__imprimio === 1);
    await p.emulateMedia({ media: 'print' });
    const hojas = await p.locator('.mat-imp:visible .mat-hoja').count();
    const guionVisible = await p.locator('.mat-imp .mat-guion:visible, .mat-imp .mat-clave:visible').count();
    comprobar(hojas === 2 && guionVisible === 0, `ficha impresa: 2 copias (media carta) y sin guion ni clave (${hojas}, ${guionVisible})`);
    comprobar((await p.locator('.mat-pantalla').isVisible()) === false, 'al imprimir no se ve la pantalla del docente');
    let pdf = `${CAPTURAS}/mat-ficha-colores-1.pdf`;
    await p.pdf({ path: pdf, format: 'Letter', preferCSSPageSize: true, printBackground: false });
    comprobar(paginasPdf(pdf) === 1, `ficha: una hoja carta con dos medias cartas (${paginasPdf(pdf)} página)`);
    const tf = textoPdf(pdf);
    comprobar(!/Lo que dice el docente|Clave/.test(tf) && (tf.match(/Colorea lo que oyes/g) ?? []).length === 2 && /Nombre:/.test(tf), 'PDF de la ficha: dos veces el título, con "Nombre:", sin guion ni clave');
    await p.emulateMedia({ media: 'screen' });

    // Ficha con guion y clave: una carta
    await p.getByRole('button', { name: 'Imprimir' }).click();
    await p.getByRole('button', { name: /Con guion y clave/ }).click();
    await p.emulateMedia({ media: 'print' });
    pdf = `${CAPTURAS}/mat-ficha-colores-1-docente.pdf`;
    await p.pdf({ path: pdf, format: 'Letter', preferCSSPageSize: true });
    comprobar(/Camiseta|camiseta azul/i.test(textoPdf(pdf)) && paginasPdf(pdf) === 1, 'hoja del docente de la ficha: trae guion y clave (1 página)');
    await p.emulateMedia({ media: 'screen' });

    // Ficha de números 2 (cantidades y numerales) y escuela 2 (memory)
    for (const [id, n] of [['numeros-ficha-2', 1], ['escuela-ficha-2', 1], ['colores-ficha-2', 1], ['numeros-ficha-1', 1]]) {
      await p.goto(url(`/docente/temas/${id.split('-')[0]}/${id}`));
      await p.waitForSelector('.mat-pantalla h1');
      await p.getByRole('button', { name: 'Imprimir' }).click();
      await p.getByRole('button', { name: /Hoja de la pareja/ }).click();
      await p.emulateMedia({ media: 'print' });
      pdf = `${CAPTURAS}/mat-${id}.pdf`;
      await p.pdf({ path: pdf, format: 'Letter', preferCSSPageSize: true });
      comprobar(paginasPdf(pdf) === n, `${id}: la hoja de la pareja cabe en una carta (${paginasPdf(pdf)})`);
      await p.emulateMedia({ media: 'screen' });
    }

    // Láminas: una por media hoja, 10 palabras = 5 hojas
    await p.goto(url('/docente/temas/numeros/numeros-laminas'));
    await p.waitForSelector('.mat-pantalla h1');
    await p.getByRole('button', { name: 'Imprimir' }).click();
    await p.emulateMedia({ media: 'print' });
    pdf = `${CAPTURAS}/mat-numeros-laminas.pdf`;
    await p.pdf({ path: pdf, format: 'Letter', preferCSSPageSize: true });
    comprobar(paginasPdf(pdf) === 5, `láminas de números: 10 láminas en 5 hojas carta, dos por hoja (${paginasPdf(pdf)})`);
    comprobar((await p.locator('.mat-imp img').count()) >= 20, 'láminas impresas con numeral, estrellas y mano');
    await p.emulateMedia({ media: 'screen' });

    // Prueba: hoja del niño (sin objetivo, sin clave) y clave del docente
    await p.goto(url('/docente/temas/colores/colores-prueba'));
    await p.waitForSelector('.mat-pantalla h1');
    await p.getByRole('button', { name: 'Imprimir' }).click();
    await p.getByRole('button', { name: /Hoja del niño/ }).click();
    await p.emulateMedia({ media: 'print' });
    pdf = `${CAPTURAS}/mat-prueba-nino.pdf`;
    await p.pdf({ path: pdf, format: 'Letter', preferCSSPageSize: true });
    const tn = textoPdf(pdf);
    comprobar(paginasPdf(pdf) === 1 && !/red|yellow|Respuesta|nota:/i.test(tn.replace(/Sin nota ni puntaje/, '')) && /Sin nota ni puntaje/.test(tn), 'hoja del niño: una carta, sin palabra objetivo, sin clave y sin casilla de nota');
    await p.emulateMedia({ media: 'screen' });
    await p.getByRole('button', { name: 'Imprimir' }).click();
    await p.getByRole('button', { name: /Clave del docente/ }).click();
    await p.emulateMedia({ media: 'print' });
    pdf = `${CAPTURAS}/mat-prueba-docente.pdf`;
    await p.pdf({ path: pdf, format: 'Letter', preferCSSPageSize: true });
    const reto = JSON.parse(readFileSync('public/cartillas/ingles-3/materiales/colores.json', 'utf8')).materiales.find((m) => m.tipo === 'prueba');
    const puestos = reto.bloques.filter((b) => b.tipo === 'item-prueba').map((b) => b.respuesta).join(', ');
    comprobar(/Respuesta/.test(textoPdf(pdf)) && textoPdf(pdf).includes(puestos), `clave del docente: marca la respuesta y trae ${puestos}`);
    await p.emulateMedia({ media: 'screen' });

    // Guía y planeador (carta, varias páginas posibles) y nota para la casa (media carta ×2)
    for (const [id, max] of [['colores-guia', 4], ['colores-planeador-1', 1], ['numeros-planeador-2', 1], ['escuela-casa', 1], ['colores-decir', 1]]) {
      await p.goto(url(`/docente/temas/${id.split('-')[0]}/${id}`));
      await p.waitForSelector('.mat-pantalla h1');
      await p.getByRole('button', { name: 'Imprimir' }).click();
      await p.emulateMedia({ media: 'print' });
      pdf = `${CAPTURAS}/mat-${id}.pdf`;
      await p.pdf({ path: pdf, format: 'Letter', preferCSSPageSize: true });
      comprobar(paginasPdf(pdf) <= max, `${id}: impresión en ${paginasPdf(pdf)} página(s) (máximo ${max})`);
      await p.emulateMedia({ media: 'screen' });
    }

    // ---- Canción en pantalla del docente: la línea resaltada avanza con el audio
    await p.goto(url('/docente/temas/colores/colores-cancion'));
    await p.waitForSelector('.letra__linea');
    comprobar((await p.locator('.letra__linea').count()) === 17 && (await p.locator('.letra .en').count()) > 10, 'canción de colores: 17 líneas visibles con las palabras en inglés destacadas');
    comprobar((await p.locator('.letra__linea--suena').count()) === 0, 'antes de cantar ninguna línea está resaltada');
    await foto(p, 'cancion-antes-390');
    await p.getByRole('button', { name: 'Escuchar' }).click();
    const lineas = [];
    for (let i = 0; i < 14; i++) {
      await p.waitForTimeout(500);
      lineas.push(await p.evaluate(() => [...document.querySelectorAll('.letra__linea')].findIndex((b) => b.getAttribute('aria-current') === 'true')));
    }
    const tiempo = await p.evaluate(() => 0);
    const distintas = [...new Set(lineas.filter((x) => x >= 0))];
    comprobar(distintas.length >= 2 && distintas.every((v, i) => i === 0 || v > distintas[i - 1]), `la línea resaltada avanza con el audio (${lineas.join(',')})`);
    await foto(p, 'cancion-suena-390');
    await p.getByRole('button', { name: 'Pausar' }).click();
    // Tocar una línea lleva el audio a ese punto
    await p.locator('.letra__linea').nth(9).click();
    await p.waitForTimeout(600);
    const alSaltar = await p.evaluate(() => [...document.querySelectorAll('.letra__linea')].findIndex((b) => b.getAttribute('aria-current') === 'true'));
    comprobar(alSaltar === 9, `tocar una línea salta a ella (${alSaltar})`);
    comprobar((await menorToque(p, '.letra__linea, .cancion__control .boton')) >= 48, 'líneas y botones de la canción de 48 px o más');
    comprobar(await sinDesborde(p), 'canción sin desborde horizontal a 390');
    // Impresión de la letra
    await p.getByRole('button', { name: 'Imprimir' }).click();
    await p.emulateMedia({ media: 'print' });
    pdf = `${CAPTURAS}/mat-cancion-colores.pdf`;
    await p.pdf({ path: pdf, format: 'Letter', preferCSSPageSize: true });
    const letraMd = json('canciones/colores.letra.json');
    const tl = textoPdf(pdf).replace(/\s+/g, ' ');
    comprobar(paginasPdf(pdf) === 1 && letraMd.lineas.every((l) => tl.includes(l.texto.slice(0, 20))) && /Estrofa 1/.test(tl) && /Coro/.test(tl), 'letra impresa completa con sus secciones en una carta');
    comprobar((await p.locator('.letra-imp b.en').count()) > 10, 'letra impresa con las palabras en inglés en negrita');
    await p.emulateMedia({ media: 'screen' });
    await c.close();
  }

  // ---- Proyectar sin sesión
  for (const [ancho, alto, nombre] of [[1366, 768, 'proyector'], [1024, 768, 'proyector-43'], [844, 390, 'celular-horizontal']]) {
    const c = await navegador.newContext({ viewport: { width: ancho, height: alto }, reducedMotion: 'reduce', serviceWorkers: 'block' });
    const p = await c.newPage();
    p.on('pageerror', (e) => errores.push(String(e)));
    p.on('console', (m) => m.type() === 'error' && !/ERR_FAILED/.test(m.text()) && errores.push(m.text()));
    await p.addInitScript(() => {
      window.__sonidos = [];
      const play = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () { window.__sonidos.push(this.src); return play.call(this); };
    });
    await p.goto(url('/proyectar'));
    await p.waitForSelector('.tarjeta-t');
    comprobar((await p.locator('.tarjeta-t:not(.nv__acceso)').count()) === 15, `${nombre}: /proyectar sin sesión lista los 15 temas`);
    await foto(p, `${nombre}-temas`);
    await p.goto(url('/proyectar/colores'));
    await p.waitForSelector('.tarjeta-t');
    const textos = await p.$$eval('.tarjeta-t', (t) => t.map((x) => x.innerText.replace(/\n/g, ' ')));
    comprobar(textos.some((t) => t.startsWith('Láminas')) && textos.some((t) => /Canción/.test(t) && !/Aquí irá/.test(t)) && textos.some((t) => /caritas/i.test(t)) && !textos.some((t) => /Aquí irá/.test(t)), `${nombre}: menú del tema con láminas, canción, caritas y juegos, sin "Aquí irá"`);
    await foto(p, `${nombre}-menu`);

    await p.goto(url('/proyectar/colores/colores-laminas'));
    await p.waitForSelector('.lamx__palabra');
    comprobar((await p.locator('.lamx__palabra').innerText()) === 'Red' && (await p.locator('.deck__cuenta').innerText()) === '1 de 10', `${nombre}: lámina 1 de 10 (red)`);
    await foto(p, `${nombre}-lamina`);
    comprobar(await sinDesborde(p) && (await p.evaluate(() => document.querySelector('.deck').scrollHeight <= document.querySelector('.deck').clientHeight + 1)), `${nombre}: lámina sin desbordes`);
    // texto no menor de 28 px a 768 de alto (en la pantalla, no en la ayuda de teclas)
    const menorTexto = await p.evaluate(() => Math.min(...[...document.querySelectorAll('.lamx__palabra, .lamx__que, .lamx__frase, .deck__suena, .deck__btn')].map((e) => parseFloat(getComputedStyle(e).fontSize))));
    if (alto >= 768) comprobar(menorTexto >= 20 && (await p.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.deck__suena')).fontSize))) >= 28, `${nombre}: "Suena" a 28 px o más (controles ${menorTexto}px)`);
    const antes = await p.evaluate(() => window.__sonidos.length);
    comprobar(antes >= 1, `${nombre}: la lámina suena al llegar`);
    await p.click('.lamx');
    comprobar((await p.evaluate(() => window.__sonidos.length)) === antes + 1, `${nombre}: tocar la lámina vuelve a sonar`);
    await p.keyboard.press('ArrowRight');
    comprobar((await p.locator('.deck__cuenta').innerText()) === '2 de 10' && (await p.locator('.lamx__palabra').innerText()) === 'Blue', `${nombre}: flecha derecha pasa a la 2 (blue)`);
    await p.keyboard.press('Space');
    await p.keyboard.press('d');
    comprobar((await p.evaluate(() => window.__sonidos.length)) >= antes + 4, `${nombre}: Espacio (otra vez) y D (despacio) suenan`);
    await p.keyboard.press('ArrowLeft');
    comprobar((await p.locator('.deck__cuenta').innerText()) === '1 de 10', `${nombre}: flecha izquierda vuelve`);
    comprobar((await menorToque(p, '.deck__btn')) >= (alto >= 768 ? 72 : 56), `${nombre}: controles de ${alto >= 768 ? 72 : 56} px o más`);
    if (alto >= 768 && ancho === 1366) {
      await p.goto(url('/proyectar/numeros/numeros-laminas'));
      await p.waitForSelector('.lamx__palabra');
      await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight');
      await p.waitForTimeout(500); await foto(p, `${nombre}-lamina-numero`);
      comprobar((await p.locator('.lamx__que').innerText()).length > 8 && (await p.locator('.lamx__frase mark').count()) === 1 && (await p.locator('.lamx__dibujos img').count()) >= 1, 'lámina de número: qué es, ejemplo resaltado y dibujo');
    }
    // Esc pide confirmar; "Seguir" cierra
    await p.keyboard.press('Escape');
    comprobar(await p.getByRole('dialog', { name: '¿Terminar la proyección?' }).isVisible(), `${nombre}: Esc pide confirmar`);
    await p.getByRole('button', { name: 'Seguir proyectando' }).click();

    // Prueba en el telón: sin clave ni objetivo escrito, 6 filas + 3 de decir
    await p.goto(url('/proyectar/colores/colores-prueba'));
    await p.waitForSelector('.deck__ctl');
    const n = Number(/de (\d+)/.exec(await p.locator('.deck__cuenta').innerText())[1]);
    comprobar(n === 11, `${nombre}: la prueba proyecta 2 títulos, 6 filas de escucha y 3 de decir = 11 pantallas (${n})`);
    await p.keyboard.press('ArrowRight');
    await p.waitForSelector('.deck__opcion');
    const cuerpoTexto = await p.locator('body').innerText();
    comprobar(!/Respuesta|Clave|doc/i.test(cuerpoTexto) && !/\bred\b/.test(await p.locator('.deck').innerText()), `${nombre}: la pantalla de la prueba no muestra la clave ni la palabra`);
    await foto(p, `${nombre}-prueba`);
    await p.locator('.deck__opcion').nth(0).click();
    comprobar((await p.locator('.deck__opcion--si').count()) === 1, `${nombre}: tocar una opción muestra cuál sonó, sin "perdiste"`);
    // Material que no se proyecta / con datos: no hay pantalla
    await p.goto(url('/proyectar/colores/colores-guia'));
    await p.waitForSelector('[data-hueco]');
    comprobar((await p.locator('.deck__ctl').count()) === 0, `${nombre}: una guía no tiene pantalla en /proyectar`);
    // Fichas: solo la consigna, nunca guion ni clave
    await p.goto(url('/proyectar/escuela/escuela-ficha-1'));
    await p.waitForSelector('.deck__consigna');
    comprobar((await p.locator('.deck__cuenta').innerText()) === '1 de 1' && !/Miren su ficha|pencil \(arriba/.test(await p.locator('body').innerText()), `${nombre}: la ficha proyecta solo la instrucción`);
    await foto(p, `${nombre}-consigna`);

    // Canción en el telón
    await p.goto(url('/proyectar/colores/colores-cancion'));
    await p.waitForSelector('.canto__linea');
    comprobar((await p.locator('.canto__linea').count()) === 5, `${nombre}: la letra está a la vista antes de cantar (5 líneas)`);
    await p.keyboard.press('Space');
    const vistos = [];
    for (let i = 0; i < 12; i++) {
      await p.waitForTimeout(500);
      vistos.push(await p.evaluate(() => document.querySelector('.canto__linea--suena')?.textContent ?? ''));
    }
    const unicos = [...new Set(vistos.filter(Boolean))];
    comprobar(unicos.length >= 2, `${nombre}: la línea que suena avanza con el audio (${unicos.length} líneas distintas)`);
    comprobar((await p.locator('.canto .en').count()) > 0, `${nombre}: palabras en inglés destacadas en la letra grande`);
    await foto(p, `${nombre}-cancion`);
    comprobar(await sinDesborde(p), `${nombre}: canción sin desbordes`);
    await p.keyboard.press('Space');
    await c.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}

comprobar(errores.length === 0, `sin errores de consola${errores.length ? ': ' + errores.slice(0, 3).join(' | ') : ''}`);
console.log(fallos.length ? `\n${fallos.length} FALLAS` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
