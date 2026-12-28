// Recorrido de TODOS los roles (dueño, coordinador, docente, niño y familia) con un detector de defectos: texto
// cortado o que se sale de su caja, desborde de la página, botones chicos o sin nombre, imágenes rotas, archivos que
// no existen, texto técnico a la vista, emojis donde deben ir dibujos y errores de JavaScript.
// Uso: `npm run build`, luego `node scripts/pruebas/recorrido-roles.mjs <ancho> [rol]`. Con PUERTO distinto, varios a la vez.
import { abrirParteFamilia, chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';
import { atender, datos, nuevaBase } from './datosRoles.mjs';

const ancho = Number(process.argv[2] ?? 390);
const soloRol = process.argv[3];
const ninos = new Set(['nino', 'familia']);
const RUTAS = {
  docente: ['', '/grupos', '/grupos/g1', '/planear', '/planear/escuela', '/fichas', '/mi-dia', '/calendario', '/juegos', '/biblioteca', '/informe', '/ayuda', '/cuenta', '/mas'].map((r) => '/docente' + r),
  coordinador: ['', '/avance', '/docentes', '/planeaciones', '/cierre', '/ayuda', '/cuenta'].map((r) => '/colegio' + r),
  dueno: ['', '/colegios/c1', '/tablero', '/uso', '/cuentas', '/cartillas'].map((r) => '/plataforma' + r),
  nino: ['/', '/tarjeta', '/codigo', '/clave', '/familia', '/escoger', '/repasar/matematicas-1', '/jugar/ingles-3/bosque-school', '/canciones'],
  familia: ['/familia'],
};
const ROL = { docente: 'docente', coordinador: 'coordinador', dueno: 'dueno' };

function revisar(esNino) {
  const ve = (e) => { if (!e.checkVisibility()) return false; const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.opacity !== '0' && !e.closest('[aria-hidden=true]'); };
  const nombre = (e) => (e.innerText || e.getAttribute('aria-label') || String(e.className) || e.tagName).trim().split('\n')[0].slice(0, 34);
  const hojas = [...document.querySelectorAll('body *')].filter((e) => ve(e) && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
  const cortado = [];
  for (const e of hojas) {
    const s = getComputedStyle(e);
    const rango = document.createRange();
    rango.selectNodeContents(e);
    const t = rango.getBoundingClientRect();
    if (t.width < 2) continue;
    // Texto aplastado: una columna tan angosta que parte las palabras en muchos renglones.
    const alto = parseFloat(s.lineHeight) || parseFloat(s.fontSize) * 1.3;
    if (t.width < 64 && t.height > alto * 3.4 && e.textContent.trim().length > 7) { cortado.push(`${nombre(e)} (aplastado en ${Math.round(t.height / alto)} renglones)`); continue; }
    if (/hidden|clip/.test(s.overflowX) && e.scrollWidth > e.clientWidth + 1 && e.clientWidth > 4) { cortado.push(`${nombre(e)} (corta ${e.scrollWidth - e.clientWidth})`); continue; }
    // ¿El texto se sale de la tarjeta o del botón que lo contiene?
    let c = e;
    for (let k = 0; k < 6 && c && c !== document.body; k++, c = c.parentElement) {
      const b = getComputedStyle(c);
      if (/auto|scroll/.test(b.overflowX)) break;
      const caja = parseFloat(b.borderTopWidth) > 0 || (b.backgroundColor !== 'rgba(0, 0, 0, 0)' && parseFloat(b.borderRadius) > 0);
      if (!caja) continue;
      const r = c.getBoundingClientRect();
      if (t.right > r.right + 1.5 || t.left < r.left - 1.5) cortado.push(`${nombre(e)} (se sale ${Math.round(Math.max(t.right - r.right, r.left - t.left))})`);
      break;
    }
  }
  const minimo = esNino ? 48 : 44;
  const tocables = [...document.querySelectorAll('button, a[href], select, input:not([type=hidden]), [role=button]')].filter((e) => ve(e) && !(innerWidth >= 1024 && e.classList.contains('mes__numero')) && !['checkbox', 'radio', 'file'].includes(e.type) && !e.closest('p, li p'));
  const chico = tocables.filter((e) => Math.min(e.offsetWidth, e.offsetHeight) < minimo).map((e) => `${nombre(e)} ${e.offsetWidth}×${e.offsetHeight}`);
  // Botones hermanos que se tocan: se ven como uno solo y se oprime el que no es.
  const pegado = tocables.filter((e) => { const h = e.nextElementSibling; if (!e.classList.contains('boton') || !h?.classList.contains('boton') || !ve(h)) return false; const a = e.getBoundingClientRect(), b = h.getBoundingClientRect(); return Math.abs(a.top - b.top) < 8 ? b.left - a.right < 4 : b.top - a.bottom < 4; }).map(nombre);
  const mudo = tocables.filter((e) => !(e.innerText?.trim() || e.getAttribute('aria-label') || e.getAttribute('title') || e.getAttribute('aria-labelledby') || e.labels?.length || e.placeholder || e.querySelector('img[alt]:not([alt=""])'))).map((e) => String(e.className).slice(0, 40) || e.tagName);
  const rota = [...document.images].filter((i) => i.complete && !i.naturalWidth && i.getAttribute('src')).map((i) => i.getAttribute('src'));
  const texto = document.body.innerText;
  const tecnico = texto.match(/\bundefined\b|\bnull\b|\bNaN\b|\[object|\{\{|migraci[oó]n|Invalid Date/gi) ?? [];
  const emoji = texto.match(/[\u{1F300}-\u{1FAFF}\u2B50\u2605]/gu) ?? [];
  const minuscula = hojas.filter((e) => /^(H1|H2|H3|P|BUTTON|LI)$/.test(e.tagName) && /^[a-záéíóúñ]/.test(e.textContent.trim()) && !/@/.test(e.textContent) && e.firstChild?.nodeType === 3).map(nombre);
  // El menú de la izquierda no puede dejar secciones por fuera de su barra.
  const menu = document.querySelector('nav.pestanas');
  if (menu && innerWidth >= 1024 && menu.scrollHeight > menu.clientHeight + 1) cortado.push(`Menú de la izquierda (faltan ${menu.scrollHeight - menu.clientHeight})`);
  const letra = hojas.filter((e) => parseFloat(getComputedStyle(e).fontSize) < (esNino ? 14 : 12)).map(nombre);
  const u = (l) => [...new Set(l)].slice(0, 8);
  return { cortado: u(cortado), chico: u(chico), pegado: u(pegado), mudo: u(mudo), rota: u(rota), tecnico: u(tecnico), emoji: u(emoji), minuscula: u(minuscula), letra: u(letra), sobra: document.documentElement.scrollWidth - innerWidth, vacia: texto.trim().length < 12 };
}

const servidor = await servir();
const nav = await chromium.launch();
let defectos = 0;
try {
  await Promise.all(Object.entries(RUTAS).filter(([r]) => !soloRol || soloRol.split(',').includes(r)).map(async ([rol, rutas]) => {
    const c = await nav.newContext({ viewport: { width: ancho, height: ancho < 700 ? 844 : 768 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO', portada: ninos.has(rol) });
    if (ROL[rol]) await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto(ROL[rol], { perfil: { rol: ROL[rol], nombre: `Prueba ${rol}`, colegio_id: rol === 'dueno' ? null : 'c1' } }))]);
    await simularSupabase(c, rol === 'docente' ? atender(nuevaBase()) : datos(false));
    const p = await c.newPage();
    const errores = new Set();
    p.on('pageerror', (e) => errores.add(`JS ${e}`));
    p.on('console', (m) => m.type() === 'error' && !/Failed to load resource/.test(m.text()) && errores.add(m.text().slice(0, 160)));
    p.on('response', (r) => { const u = new URL(r.url()); if (r.status() >= 400 && !/\/(rest|auth)\/v1\//.test(u.pathname)) errores.add(`${r.status()} ${u.pathname}`); else if (r.status() === 404) errores.add(`sin simular ${u.pathname}`); });
    const mirar = async (etiqueta) => {
      const m = await p.evaluate(revisar, ninos.has(rol));
      const partes = Object.entries(m).filter(([k, v]) => (k === 'sobra' ? v > 1 : Array.isArray(v) ? v.length : v)).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(' | ') : v}`);
      if (errores.size) partes.push(`errores: ${[...errores].join(' | ')}`);
      errores.clear();
      if (partes.length) defectos++;
      console.log(`${partes.length ? 'MIRAR' : 'bien '} ${rol} ${etiqueta} @${ancho}${partes.map((x) => `\n        ${x}`).join('')}`);
      await p.screenshot({ path: `${CAPTURAS}/r${ancho}-${rol}${etiqueta.replace(/[^a-z0-9]+/gi, '-')}.png`, fullPage: true });
    };
    for (const r of rutas) {
      await p.goto(new URL(r, URL_APP).href);
      await p.waitForLoadState('networkidle', { timeout: 6000 }).catch(() => {});
      await p.waitForTimeout(500);
      if (rol === 'familia') {
        const puerta = p.locator('.casa__puerta-familia');
        await puerta.scrollIntoViewIfNeeded();
        const caja = await puerta.boundingBox();
        await p.mouse.move(caja.x + caja.width / 2, caja.y + caja.height / 2);
        await p.mouse.down(); await p.waitForTimeout(2600); await p.mouse.up();
        await p.waitForSelector('[class*="zfamilia"]', { timeout: 8000 });
        await p.waitForTimeout(800);
        await mirar('/Semana');
        await abrirParteFamilia(p, 'Cómo va'); await p.waitForTimeout(500); await mirar('/Avance');
        for (const t of ['Asistencia', 'Notas']) {
          const b = p.locator('.zfamilia__cambio button', { hasText: new RegExp(`^${t}$`) });
          if (await b.count()) { await b.click(); await p.waitForTimeout(500); await mirar(`/${t}`); } else console.log(`FALTA la vista ${t}`);
        }
        await abrirParteFamilia(p, 'Mensajes'); await p.waitForTimeout(500); await mirar('/Mensajes');
      } else {
        await mirar(r);
      }
      if (rol === 'nino' && r === '/familia') {
        for (const t of ['Tareas', 'Mis logros', 'niforme', 'Repasar']) {
          await p.goto(new URL('/familia', URL_APP).href);
          await p.waitForSelector('.casa');
          await p.locator('.casa button', { hasText: t }).first().click();
          await p.waitForTimeout(900);
          await mirar(`/casa/${t}`);
        }
      }
    }
    await c.close();
  }));
} finally {
  await nav.close();
  servidor.kill();
}
console.log(`\n${defectos} pantallas por mirar`);
process.exit(0);
