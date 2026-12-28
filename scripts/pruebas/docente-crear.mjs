// Prueba en pantalla del botón «Crear», Preparar sin grupo y con dos grupos, y «Guardados» en Biblioteca.
// Uso: `npm run build`, luego `node scripts/pruebas/docente-crear.mjs`.
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const url = (ruta) => new URL(ruta, URL_APP).href;
const hoyCo = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());

const fallos = [];
const comprobar = (ok, texto) => {
  console.log(ok ? 'bien ' : 'FALLA', texto);
  if (!ok) fallos.push(texto);
};

const foto = (pagina, nombre) => pagina.screenshot({ path: `${CAPTURAS}/${nombre}.png` });

function baseDatos({ conGrupos }) {
  const grupos = conGrupos
    ? [
        { id: 'g1', nombre: 'Transición A', grado: 'Preescolar', colegio_id: 'c1', codigo: 'PAT34', cartilla_id: 'ingles-3' },
        { id: 'g2', nombre: 'Tercero B', grado: '3°', colegio_id: 'c1', codigo: 'SOL56', cartilla_id: 'matematicas-3' },
      ]
    : [];
  const ninos = conGrupos
    ? [
        { id: 's1', grupo_id: 'g1', apodo: 'Andrés', avatar: 'tavi', autorizacion: '2026-11-01', archivado_en: null, pelota: 'futbol' },
        { id: 's2', grupo_id: 'g1', apodo: 'Camila', avatar: 'mika', autorizacion: '2026-11-01', archivado_en: null, pelota: 'colores' },
        { id: 's3', grupo_id: 'g2', apodo: 'Isabela', avatar: 'bruno', autorizacion: '2026-11-01', archivado_en: null, pelota: 'voleibol' },
        { id: 's4', grupo_id: 'g2', apodo: 'Samuel', avatar: 'tavi', autorizacion: '2026-11-01', archivado_en: null, pelota: 'basquet' },
      ]
    : [];
  const planes = conGrupos
    ? [{ grupo_id: 'g1', cartilla_id: 'ingles-3', tema_id: 'escuela', clase1: hoyCo, clase2: null, estado: 'en-curso' }]
    : [];
  return { grupos, ninos, planes };
}

function atenderSupabase(base) {
  return async (u, q) => {
    const p = u.pathname;
    const m = q.method();
    if (p === '/rest/v1/rpc/mi_perfil') {
      return { json: { rol: 'docente', nombre: 'Profe Laura', colegio_id: 'c1', activo: true } };
    }
    if (p === '/rest/v1/rpc/mis_codigos') {
      return { json: base.grupos.map((g) => ({ grupo_id: g.id, codigo: g.codigo })) };
    }
    if (p === '/rest/v1/grupos' && m === 'GET') {
      const filtroId = u.searchParams.get('id');
      if (filtroId?.startsWith('eq.')) {
        const id = filtroId.slice(3);
        return { json: base.grupos.filter((g) => g.id === id) };
      }
      return { json: base.grupos };
    }
    if (p === '/rest/v1/colegios' && m === 'GET') {
      return { json: [{ nombre: 'I.E. Jorge Barco Mora', escudo: null, color_1: null, color_2: null }] };
    }
    if (p === '/rest/v1/estudiantes' && m === 'GET') {
      const sel = u.searchParams.get('select') ?? '';
      const filtroGrupo = u.searchParams.get('grupo_id');
      let lista = base.ninos;
      if (filtroGrupo?.startsWith('eq.')) {
        const gid = filtroGrupo.slice(3);
        lista = lista.filter((n) => n.grupo_id === gid);
      }
      if (sel.startsWith('grupo_id')) {
        return { json: lista.map((n) => ({ grupo_id: n.grupo_id, archivado_en: n.archivado_en })) };
      }
      return { json: lista };
    }
    if (p === '/rest/v1/planes_tema' && m === 'GET') {
      const filtroGrupo = u.searchParams.get('grupo_id');
      if (filtroGrupo?.startsWith('eq.')) {
        const gid = filtroGrupo.slice(3);
        return { json: base.planes.filter((x) => x.grupo_id === gid) };
      }
      return { json: base.planes };
    }
    return null;
  };
}

async function abrirDocente(navegador, base, { ancho, alto }) {
  const c = await navegador.newContext({
    viewport: { width: ancho, height: alto },
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
    locale: 'es-CO',
  });
  await c.addInitScript(
    ([llave, valor]) => {
      if (!sessionStorage.sembrado) {
        localStorage.setItem(llave, valor);
        sessionStorage.sembrado = '1';
      }
    },
    [
      LLAVE_ADULTO,
      JSON.stringify(
        sesionAdulto('docente', {
          correo: 'profe.laura@colegio.test',
          perfil: { rol: 'docente', nombre: 'Profe Laura', colegio_id: 'c1' },
        }),
      ),
    ],
  );
  await simularSupabase(c, atenderSupabase(base));
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(`pageerror: ${e}`));
  p.on('console', (m) => {
    if (m.type() === 'error') errores.push(`console.error: ${m.text()}`);
  });
  return { c, p, errores };
}

/** Espera a que termine cualquier estado de carga y se pinte el título principal. */
async function esperarListo(p, timeout = 12000) {
  await p.waitForSelector('main', { timeout });
  await p.waitForFunction(
    () => {
      const main = document.querySelector('main');
      if (!main || main.getAttribute('aria-busy') === 'true') return false;
      if (main.querySelector('[aria-busy="true"]')) return false;
      const cargando = [...main.querySelectorAll('[role="status"]')].some(
        (el) => el.offsetParent !== null && /cargando/i.test(el.textContent ?? ''),
      );
      if (cargando) return false;
      const h1 = main.querySelector('h1');
      return Boolean(h1 && h1.offsetParent !== null && (h1.textContent ?? '').trim().length > 0);
    },
    null,
    { timeout },
  );
}

/** Mide desborde horizontal y el tamaño mínimo (ancho y alto) de los controles visibles que cumplen el selector. */
async function medir(p, selector) {
  return p.evaluate((sel) => {
    const desborde = document.documentElement.scrollWidth > window.innerWidth;
    const hoja = document.getElementById('hoja-crear-docente');
    const desbordeHoja = Boolean(hoja && hoja.scrollWidth > hoja.clientWidth);
    const visibles = [...document.querySelectorAll(sel)].filter((el) => {
      if (typeof el.checkVisibility === 'function') {
        if (!el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
      } else {
        if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') return false;
        const cs = getComputedStyle(el);
        if (cs.visibility === 'hidden' || cs.display === 'none') return false;
      }
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
    const pequenos = [];
    let minimo = Infinity;
    for (const el of visibles) {
      const r = el.getBoundingClientRect();
      const lado = Math.min(r.width, r.height);
      if (lado < minimo) minimo = lado;
      if (r.width < 48 || r.height < 48) {
        const texto = (el.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 24);
        pequenos.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} (${Math.round(r.width)}x${Math.round(r.height)} «${texto}»)`);
      }
    }
    return {
      desborde: desborde || desbordeHoja,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      cantidad: visibles.length,
      minimo: visibles.length ? Math.round(minimo) : 0,
      pequenos,
    };
  }, selector);
}

/** Comprueba que la pantalla actual cargó contenido útil sin avisos ni estados de error. */
async function verificarSinError(p, etiqueta) {
  await esperarListo(p);
  const estado = await p.evaluate(() => {
    const main = document.querySelector('main');
    const h1 = main?.querySelector('h1')?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
    const texto = main?.innerText?.replace(/\s+/g, ' ').trim() ?? '';
    const mensajesError = [...document.querySelectorAll('.mensaje--error')]
      .filter((el) => el.offsetParent !== null && (el.textContent ?? '').trim().length > 0)
      .map((el) => el.textContent.trim());
    const falloCarga = /No se pudo cargar|No encontramos|Este enlace ya no sirve|Algo salió mal/i.test(texto);
    const desborde = document.documentElement.scrollWidth > window.innerWidth;
    return { h1, largo: texto.length, mensajesError, falloCarga, desborde, ruta: location.pathname + location.search };
  });
  const bien =
    estado.h1.length > 0 &&
    estado.largo > 20 &&
    !estado.falloCarga &&
    estado.mensajesError.length === 0 &&
    !estado.desborde;
  comprobar(
    bien,
    `${etiqueta}: abre sin error (${estado.ruta}, h1=«${estado.h1}»${estado.desborde ? ', DESBORDE' : ''}${estado.falloCarga ? ', FALLO DE CARGA' : ''}${estado.mensajesError.length ? `, errores: ${estado.mensajesError.join('; ')}` : ''})`,
  );
}

/** Abre la hoja «Crear» desde la barra superior y espera a que muestre sus cinco cuadros. */
async function abrirHojaCrear(p) {
  await p.locator('button.barra__crear').click();
  await p.waitForSelector('#hoja-crear-docente[role="dialog"][aria-modal="true"]', { timeout: 5000 });
  await p.waitForSelector('#hoja-crear-docente .cuadro', { timeout: 5000 });
}

let servidor;
let navegador;

try {
  servidor = await servir();
  navegador = await chromium.launch();
  for (const [ancho, alto] of [
    [390, 844],
    [1366, 768],
  ]) {
    const tam = `${ancho}×${alto}`;

    // ---------------------------------------------------------------- 1. Sin grupo
    {
      const { c, p, errores } = await abrirDocente(navegador, baseDatos({ conGrupos: false }), { ancho, alto });
      try {
        await p.goto(url('/docente/preparar'));
        await esperarListo(p);
        await p.waitForSelector('.preparar-selector');
        await p.waitForSelector('.ciclo-tema');
        await p.waitForSelector('main .cuadro');

        const grados = await p.locator('.preparar-selector [aria-label="Grado"] button').allInnerTexts();
        const materias = await p.locator('.preparar-selector [aria-label="Materia"] button').allInnerTexts();
        comprobar(
          grados.length === 6 && grados.includes('Transición') && grados.includes('1.°') && grados.includes('5.°'),
          `${tam} sin grupo: Preparar muestra selector de grados (${grados.join(', ')})`,
        );
        comprobar(
          materias.length === 4 && ['Matemáticas', 'Español', 'Inglés', 'Artística'].every((m) => materias.includes(m)),
          `${tam} sin grupo: Preparar muestra selector de materias (${materias.join(', ')})`,
        );

        const cuadrosIniciales = await p.locator('main .cuadro .cuadro__titulo').allInnerTexts();
        comprobar(
          cuadrosIniciales.join(',') === 'Guía,Láminas,Fichas,Juegos,Evaluación,Tarea',
          `${tam} sin grupo: Preparar muestra los seis cuadros (${cuadrosIniciales.join(', ')})`,
        );
        const textoPreparar = await p.locator('main').innerText();
        comprobar(
          !textoPreparar.includes('Cree un grupo para empezar') &&
            !textoPreparar.includes('Armar ficha') &&
            !textoPreparar.includes('Armar juego'),
          `${tam} sin grupo: Preparar no bloquea ni repite Armar ficha / Armar juego`,
        );

        const medPrep = await medir(p, '.barra__crear, .preparar-selector button, .ciclo-tema, main .cuadro, main button, main a.boton');
        comprobar(
          !medPrep.desborde && medPrep.cantidad > 0 && medPrep.pequenos.length === 0,
          `${tam} sin grupo: Preparar sin desborde y botones >= 48 px (mín ${medPrep.minimo} px${medPrep.pequenos.length ? `, pequeños: ${medPrep.pequenos.join(', ')}` : ''})`,
        );

        await foto(p, `preparar-sin-grupo-${ancho}`);

        // Cambiar grado y materia y comprobar que se actualiza y se recuerda en sessionStorage.
        const temaInicial = (await p.locator('.ciclo-tema strong').innerText()).trim();
        await p.locator('.preparar-selector [aria-label="Grado"] button', { hasText: '1.°' }).click();
        await p.locator('.preparar-selector [aria-label="Materia"] button', { hasText: 'Matemáticas' }).click();
        await p.waitForSelector('.preparar-selector [aria-label="Grado"] button[aria-pressed="true"]:has-text("1.°")');
        await p.waitForSelector('.preparar-selector [aria-label="Materia"] button[aria-pressed="true"]:has-text("Matemáticas")');
        await p.waitForFunction(
          (antes) => {
            const actual = document.querySelector('.ciclo-tema strong')?.textContent?.trim();
            return Boolean(actual && actual !== antes);
          },
          temaInicial,
          { timeout: 10000 },
        );
        const temaNuevo = (await p.locator('.ciclo-tema strong').innerText()).trim();
        const guardadoSesion = await p.evaluate(() => sessionStorage.getItem('pc_docente_preparar_sin_grupo_v1'));
        comprobar(
          guardadoSesion === 'matematicas-1' && temaNuevo.length > 0 && temaNuevo !== temaInicial,
          `${tam} sin grupo: cambiar a 1.° y Matemáticas actualiza el tema («${temaInicial}» -> «${temaNuevo}») y guarda en sessionStorage (${guardadoSesion})`,
        );

        // Guía, Láminas, Fichas, Juegos y Evaluación abren algo que no es un error.
        const destinos = [
          { titulo: 'Guía', patron: /^\/docente\/planear\/.+/ },
          { titulo: 'Láminas', patron: /^\/docente\/temas\/.+/ },
          { titulo: 'Fichas', patron: /^\/docente\/temas\/.+/ },
          { titulo: 'Juegos', patron: /^\/docente\/juegos$/ },
          { titulo: 'Evaluación', patron: /^\/docente\/temas\/.+/ },
        ];
        for (const { titulo, patron } of destinos) {
          await p.locator(`main .cuadro:has(.cuadro__titulo:text-is("${titulo}"))`).click();
          await p.waitForFunction((src) => new RegExp(src).test(location.pathname), patron.source, { timeout: 10000 });
          await verificarSinError(p, `${tam} sin grupo Preparar -> ${titulo}`);

          await p.goto(url('/docente/preparar'));
          await esperarListo(p);
          await p.waitForSelector('.ciclo-tema');
          const recuerda = await p.locator('.preparar-selector [aria-label="Materia"] button[aria-pressed="true"]:has-text("Matemáticas")').count();
          comprobar(recuerda === 1, `${tam} sin grupo: al volver a Preparar tras ${titulo} recuerda 1.° y Matemáticas`);
        }

        // Tarea sin grupo lleva a crear grupo (/docente/grupos).
        await p.locator('main .cuadro:has(.cuadro__titulo:text-is("Tarea"))').click();
        await p.waitForFunction(() => location.pathname === '/docente/grupos', null, { timeout: 10000 });
        await verificarSinError(p, `${tam} sin grupo Preparar -> Tarea lleva a /docente/grupos`);
        const txtGrupos = await p.locator('main').innerText();
        comprobar(
          /crear|nuevo|grupo/i.test(txtGrupos),
          `${tam} sin grupo: Tarea lleva a pantalla de crear grupo`,
        );

        // Desde Crear -> Tarea sin grupo pide crear grupo y su botón lleva a /docente/grupos.
        await p.goto(url('/docente'));
        await esperarListo(p);
        await abrirHojaCrear(p);
        await p.locator('#hoja-crear-docente .cuadro', { hasText: 'Tarea' }).click();
        await p.waitForSelector('#hoja-crear-docente button:has-text("Crear grupo")', { timeout: 5000 });
        const txtCrearSinGrupo = await p.locator('#hoja-crear-docente').innerText();
        comprobar(
          txtCrearSinGrupo.includes('Cree un grupo para empezar'),
          `${tam} sin grupo: Crear -> Tarea muestra «Cree un grupo para empezar»`,
        );
        const medSinGrupoHoja = await medir(p, '#hoja-crear-docente button, #hoja-crear-docente a');
        comprobar(
          !medSinGrupoHoja.desborde && medSinGrupoHoja.pequenos.length === 0,
          `${tam} sin grupo: hoja Crear -> Tarea sin desborde y botones >= 48 px (mín ${medSinGrupoHoja.minimo} px)`,
        );
        await p.locator('#hoja-crear-docente button', { hasText: 'Crear grupo' }).click();
        await p.waitForFunction(() => location.pathname === '/docente/grupos', null, { timeout: 10000 });
        await p.waitForSelector('#hoja-crear-docente', { state: 'detached', timeout: 5000 });
        comprobar(
          new URL(p.url()).pathname === '/docente/grupos',
          `${tam} sin grupo: botón «Crear grupo» en hoja Crear navega a /docente/grupos`,
        );

        // «Guardados» se ve en la Biblioteca aunque esté vacío.
        await p.evaluate(() => localStorage.removeItem('cuaderno.docente.biblioteca_guardados.v1'));
        await p.goto(url('/docente/biblioteca'));
        await esperarListo(p);
        const guardadosVisible = await p.locator('#bib-seccion-guardados').isVisible();
        const guardadosTitulo = await p.locator('#bib-seccion-guardados h2', { hasText: 'Guardados' }).isVisible();
        const guardadosTexto = (await p.locator('#bib-seccion-guardados').innerText()).replace(/\s+/g, ' ').trim();
        comprobar(
          guardadosVisible && guardadosTitulo && /Guardar/i.test(guardadosTexto),
          `${tam}: «Guardados» se ve en Biblioteca aunque esté vacío («${guardadosTexto.slice(0, 90)}»)`,
        );
        const medBib = await medir(p, '.barra__crear, main .cuadro, main button, main a.boton');
        comprobar(
          !medBib.desborde && medBib.pequenos.length === 0,
          `${tam}: Biblioteca sin desborde y botones >= 48 px (mín ${medBib.minimo} px${medBib.pequenos.length ? `, pequeños: ${medBib.pequenos.join(', ')}` : ''})`,
        );

        comprobar(errores.length === 0, `${tam} sin grupo: sin errores de consola/página (${errores.join(' | ')})`);
      } finally {
        await c.close();
      }
    }

    // ---------------------------------------------------------------- 2. Con dos grupos
    {
      const { c, p, errores } = await abrirDocente(navegador, baseDatos({ conGrupos: true }), { ancho, alto });
      try {
        // «Crear» está en Hoy, Planear, Preparar, Clase y Revisar.
        const pantallas = [
          { ruta: '/docente', nombre: 'Hoy' },
          { ruta: '/docente/planear', nombre: 'Planear' },
          { ruta: '/docente/preparar', nombre: 'Preparar' },
          { ruta: '/docente/clase', nombre: 'Clase' },
          { ruta: '/docente/revisar', nombre: 'Revisar' },
        ];
        for (const { ruta, nombre } of pantallas) {
          await p.goto(url(ruta));
          await esperarListo(p);
          const btnCrear = p.locator('button.barra__crear');
          const visible = await btnCrear.isVisible();
          const caja = visible ? await btnCrear.boundingBox() : null;
          const desborde = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
          comprobar(
            visible && caja !== null && caja.width >= 48 && caja.height >= 48 && !desborde,
            `${tam}: botón «Crear» visible y >= 48 px en ${nombre} (${caja ? `${Math.round(caja.width)}x${Math.round(caja.height)}` : 'oculto'}${desborde ? ', DESBORDE' : ''})`,
          );
        }

        // Con dos grupos: Preparar funciona como antes (selector de grupos, sin selector de grado/materia, cambia de grupo y Tarea apunta al grupo activo).
        await p.goto(url('/docente/preparar'));
        await esperarListo(p);
        await p.waitForSelector('.ciclo-grupos[aria-label="Elegir grupo activo"]');
        await p.waitForSelector('.ciclo-tema');

        const selectorSinGrupo = await p.locator('.preparar-selector').count();
        const chipsGrupo = await p.locator('.ciclo-grupos[aria-label="Elegir grupo activo"] button').allInnerTexts();
        const cuadrosConGrupo = await p.locator('main .cuadro .cuadro__titulo').allInnerTexts();
        const hrefTareaG1 = await p.locator('main a.cuadro', { hasText: 'Tarea' }).getAttribute('href');
        comprobar(
          selectorSinGrupo === 0 &&
            chipsGrupo.includes('Transición A') &&
            chipsGrupo.includes('Tercero B') &&
            cuadrosConGrupo.join(',') === 'Guía,Láminas,Fichas,Juegos,Evaluación,Tarea' &&
            hrefTareaG1 === '/docente/grupos/g1/tareas',
          `${tam} con dos grupos: Preparar muestra selector de grupos (${chipsGrupo.join(', ')}), seis cuadros y Tarea hacia g1 (${hrefTareaG1})`,
        );

        const temaG1 = (await p.locator('.ciclo-tema strong').innerText()).trim();
        await p.locator('.ciclo-grupos[aria-label="Elegir grupo activo"] button', { hasText: 'Tercero B' }).click();
        await p.waitForSelector('.ciclo-grupos[aria-label="Elegir grupo activo"] button[aria-pressed="true"]:has-text("Tercero B")');
        await p.waitForSelector('main a.cuadro[href="/docente/grupos/g2/tareas"]');
        await p.waitForFunction(
          (antes) => {
            const actual = document.querySelector('.ciclo-tema strong')?.textContent?.trim();
            return Boolean(actual && actual !== antes);
          },
          temaG1,
          { timeout: 10000 },
        );
        const temaG2 = (await p.locator('.ciclo-tema strong').innerText()).trim();
        const hrefTareaG2 = await p.locator('main a.cuadro', { hasText: 'Tarea' }).getAttribute('href');
        comprobar(
          hrefTareaG2 === '/docente/grupos/g2/tareas' && temaG2.length > 0 && temaG2 !== temaG1,
          `${tam} con dos grupos: al elegir Tercero B, Preparar actualiza tema («${temaG1}» -> «${temaG2}») y Tarea a g2 (${hrefTareaG2})`,
        );
        const medPrep2 = await medir(p, '.barra__crear, .ciclo-grupos button, .ciclo-tema, main .cuadro');
        comprobar(
          !medPrep2.desborde && medPrep2.pequenos.length === 0,
          `${tam} con dos grupos: Preparar sin desborde y botones >= 48 px (mín ${medPrep2.minimo} px${medPrep2.pequenos.length ? `, pequeños: ${medPrep2.pequenos.join(', ')}` : ''})`,
        );

        // Hoja «Crear»: cinco cuadros, foco dentro, captura, medidas, Escape cierra y devuelve foco al botón.
        await p.goto(url('/docente'));
        await esperarListo(p);
        await abrirHojaCrear(p);

        const titulosCrear = await p.locator('#hoja-crear-docente .cuadro .cuadro__titulo').allInnerTexts();
        comprobar(
          titulosCrear.join(',') === 'Ficha,Planeación,Evaluación,Tarea,Juego',
          `${tam}: hoja «Crear» muestra los cinco cuadros (${titulosCrear.join(', ')})`,
        );

        await p.waitForFunction(
          () => {
            const hoja = document.getElementById('hoja-crear-docente');
            return Boolean(hoja && document.activeElement && hoja.contains(document.activeElement));
          },
          null,
          { timeout: 3000 },
        );
        const focoDentro = await p.evaluate(() => {
          const hoja = document.getElementById('hoja-crear-docente');
          return Boolean(hoja && document.activeElement && hoja.contains(document.activeElement));
        });
        comprobar(focoDentro, `${tam}: al abrir la hoja «Crear» el foco entra al diálogo`);

        const medHoja = await medir(p, '.barra__crear, #hoja-crear-docente button, #hoja-crear-docente a');
        comprobar(
          !medHoja.desborde && medHoja.cantidad >= 6 && medHoja.pequenos.length === 0,
          `${tam}: hoja «Crear» sin desborde y botones >= 48 px (mín ${medHoja.minimo} px${medHoja.pequenos.length ? `, pequeños: ${medHoja.pequenos.join(', ')}` : ''})`,
        );

        await foto(p, `crear-hoja-${ancho}`);

        await p.keyboard.press('Escape');
        await p.waitForSelector('#hoja-crear-docente', { state: 'detached', timeout: 5000 });
        const focoVolvio = await p.evaluate(
          () => document.activeElement === document.querySelector('button.barra__crear'),
        );
        comprobar(focoVolvio, `${tam}: Escape cierra la hoja «Crear» y el foco vuelve al botón «Crear»`);

        // 1) Ficha -> /docente/fichas?familia=hoja (Hoja suelta activa)
        await abrirHojaCrear(p);
        await p.locator('#hoja-crear-docente .cuadro', { hasText: 'Ficha' }).click();
        await p.waitForSelector('#hoja-crear-docente', { state: 'detached', timeout: 5000 });
        await p.waitForSelector('h1:has-text("Armar ficha")', { timeout: 15000 });
        const urlFicha = new URL(p.url());
        const tabHojaActiva = await p.locator('[role="tab"]:has-text("Hoja suelta")').getAttribute('aria-selected');
        comprobar(
          urlFicha.pathname === '/docente/fichas' &&
            urlFicha.searchParams.get('familia') === 'hoja' &&
            tabHojaActiva === 'true',
          `${tam}: Crear -> Ficha abre /docente/fichas?familia=hoja en Hoja suelta (${urlFicha.pathname}${urlFicha.search})`,
        );
        await verificarSinError(p, `${tam} Crear -> Ficha`);

        // 2) Planeación -> /docente/planear/armar
        await abrirHojaCrear(p);
        await p.locator('#hoja-crear-docente .cuadro', { hasText: 'Planeación' }).click();
        await p.waitForSelector('#hoja-crear-docente', { state: 'detached', timeout: 5000 });
        await p.waitForFunction(() => location.pathname === '/docente/planear/armar', null, { timeout: 10000 });
        await verificarSinError(p, `${tam} Crear -> Planeación`);

        // 3) Evaluación -> /docente/fichas?familia=evaluacion (abre ya en Evaluación)
        await abrirHojaCrear(p);
        await p.locator('#hoja-crear-docente .cuadro', { hasText: 'Evaluación' }).click();
        await p.waitForSelector('#hoja-crear-docente', { state: 'detached', timeout: 5000 });
        await p.waitForSelector('h1:has-text("Armar ficha")', { timeout: 15000 });
        await p.waitForSelector('[role="tab"]:has-text("Evaluación")[aria-selected="true"]', { timeout: 10000 });
        await p.waitForSelector('text=2 · Contenido de la evaluación', { timeout: 10000 });
        const urlEval = new URL(p.url());
        const tabEvalActiva = await p.locator('[role="tab"]:has-text("Evaluación")').getAttribute('aria-selected');
        const panelEvalVisible = await p.locator('h2:has-text("2 · Contenido de la evaluación")').isVisible();
        comprobar(
          urlEval.pathname === '/docente/fichas' &&
            urlEval.searchParams.get('familia') === 'evaluacion' &&
            tabEvalActiva === 'true' &&
            panelEvalVisible,
          `${tam}: Crear -> Evaluación abre ya en evaluación (${urlEval.pathname}${urlEval.search})`,
        );
        await verificarSinError(p, `${tam} Crear -> Evaluación`);

        // 4) Juego -> pregunta «Para el aula» o «Para cada niño»; la segunda abre /docente/juegos/armar
        await abrirHojaCrear(p);
        await p.locator('#hoja-crear-docente .cuadro', { hasText: 'Juego' }).click();
        await p.locator('#hoja-crear-docente .cuadro', { hasText: 'Para el aula' }).waitFor({ timeout: 5000 });
        await p.locator('#hoja-crear-docente .cuadro', { hasText: 'Para cada niño' }).click();
        await p.waitForSelector('#hoja-crear-docente', { state: 'detached', timeout: 5000 });
        await p.waitForSelector('h1:has-text("Armar un juego")', { timeout: 10000 });
        comprobar(
          new URL(p.url()).pathname === '/docente/juegos/armar',
          `${tam}: Crear -> Juego abre /docente/juegos/armar`,
        );
        await verificarSinError(p, `${tam} Crear -> Juego`);

        // 5) Tarea con dos grupos -> pregunta el grupo y abre /docente/grupos/<id>/tareas
        await abrirHojaCrear(p);
        await p.locator('#hoja-crear-docente .cuadro', { hasText: 'Tarea' }).click();
        await p.waitForSelector('#hoja-crear-docente .crear-grupo-btn', { timeout: 5000 });
        const opcionesGrupo = await p.locator('#hoja-crear-docente .crear-grupo-btn__nombre').allInnerTexts();
        const textoPregunta = await p.locator('#hoja-crear-docente').innerText();
        comprobar(
          textoPregunta.includes('Elija el grupo para esta tarea') &&
            opcionesGrupo.includes('Transición A') &&
            opcionesGrupo.includes('Tercero B'),
          `${tam}: Crear -> Tarea pregunta el grupo con nombres completos (${opcionesGrupo.join(', ')})`,
        );
        const medGruposHoja = await medir(p, '#hoja-crear-docente button, #hoja-crear-docente a');
        comprobar(
          !medGruposHoja.desborde && medGruposHoja.pequenos.length === 0,
          `${tam}: selector de grupo en hoja Crear sin desborde y botones >= 48 px (mín ${medGruposHoja.minimo} px)`,
        );

        await p.locator('#hoja-crear-docente .crear-grupo-btn', { hasText: 'Tercero B' }).click();
        await p.waitForSelector('#hoja-crear-docente', { state: 'detached', timeout: 5000 });
        await p.waitForFunction(() => location.pathname === '/docente/grupos/g2/tareas', null, { timeout: 10000 });
        comprobar(
          new URL(p.url()).pathname === '/docente/grupos/g2/tareas',
          `${tam}: elegir Tercero B abre /docente/grupos/g2/tareas`,
        );
        await verificarSinError(p, `${tam} Crear -> Tarea (Tercero B)`);

        comprobar(errores.length === 0, `${tam} con dos grupos: sin errores de consola/página (${errores.join(' | ')})`);

        // 6) Sin conexión y sin copia guardada: no dice que le falta un grupo, avisa y deja reintentar.
        await p.evaluate((k) => Object.keys(localStorage).filter((x) => x !== k).forEach((x) => localStorage.removeItem(x)), LLAVE_ADULTO);
        let cortar = true;
        await p.route('**/rest/v1/grupos*', (r) => (cortar ? r.abort() : r.fallback()));
        await p.goto(url('/docente/ayuda'));
        await abrirHojaCrear(p);
        await p.locator('#hoja-crear-docente .cuadro', { hasText: 'Tarea' }).click();
        const reintentar = p.locator('#hoja-crear-docente').getByRole('button', { name: 'Reintentar', exact: true });
        await reintentar.waitFor({ timeout: 8000 });
        const textoSinRed = await p.locator('#hoja-crear-docente').innerText();
        cortar = false;
        await reintentar.click();
        await p.waitForSelector('#hoja-crear-docente .crear-grupo-btn', { timeout: 8000 });
        comprobar(
          textoSinRed.includes('No se pudieron cargar sus grupos') && !textoSinRed.includes('Cree un grupo'),
          `${tam}: Crear -> Tarea sin conexión avisa y «Reintentar» trae los grupos`,
        );
      } finally {
        await c.close();
      }
    }
  }
} catch (error) {
  comprobar(false, `error inesperado en la prueba: ${error instanceof Error ? error.stack || error.message : String(error)}`);
} finally {
  await navegador?.close?.();
  servidor?.kill?.();
}

console.log(fallos.length ? `\n${fallos.length} fallas:\n- ${fallos.join('\n- ')}` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
