// Entrada con el código único del niño (migraciones 030 y 032), con Supabase simulado, a 390 × 844:
//   · el QR de la tarjeta (/t/SNJ-7K4P) abre directo la pantalla del PIN de tres imágenes;
//   · el código también se escribe con un teclado que ofrece solo los símbolos posibles (sigla sin I, L ni O;
//     las 4 últimas sin vocales);
//   · un código que no existe y un PIN errado responden lo mismo (nunca "no existe");
//   · al acertar, el niño queda guardado en el celular y entra a su casa;
//   · la entrada por código de grupo de siempre sigue funcionando.
// Uso: `npm run build`, luego `node scripts/pruebas/codigo-nino.mjs`.
import { chromium, servir, URL_APP } from './comun.mjs';

const url = (r) => new URL(r, URL_APP).href;
const ruta = (p) => new URL(p.url()).pathname;
const PIN = ['sol', 'luna', 'pez', 'hoja', 'corazón', 'casa', 'gota', 'estrella', 'nube', 'flor'];
const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const llamadas = [];

async function simular(contexto) {
  await contexto.route(/\/(auth|rest)\/v1\//, async (r) => {
    const q = r.request();
    const u = new URL(q.url());
    const cuerpo = q.postData() ? JSON.parse(q.postData()) : {};
    const responder = (json, status = 200) => r.fulfill({ status, contentType: 'application/json', body: json === undefined ? '' : JSON.stringify(json) });
    if (u.pathname === '/auth/v1/signup') return responder({ access_token: 'anon-1', refresh_token: 'ra', expires_in: 3600, user: { id: 'aparato' } });
    if (u.pathname === '/rest/v1/rpc/entrar_por_codigo') {
      llamadas.push(cuerpo);
      if (cuerpo.p_codigo === 'SNJ-7K4P' && cuerpo.p_pin === '172') {
        return responder({ estado: 'ok', estudiante_id: 's1', apodo: 'Sara', avatar: 'mika', grupo: '3B', cartilla: 'ingles-3', materias: ['ingles-3'], recordar: true, duracion_horas: null });
      }
      return responder({ estado: 'errado' });
    }
    if (u.pathname === '/rest/v1/rpc/lista_grupo') {
      return responder(cuerpo.p_codigo === 'K7M2P' ? [{ id: 's1', apodo: 'Sara', avatar: 'mika', grupo: '3B' }] : []);
    }
    if (u.pathname === '/rest/v1/rpc/entrar_estudiante') return responder(cuerpo.p_pin === '172' ? 'ok' : 'errado');
    if (u.pathname.startsWith('/rest/v1/rpc/')) return responder(q.method() === 'POST' ? [] : []);
    return responder([]);
  });
}

async function nuevo(navegador) {
  const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
  await c.route('**/*.mp4', (r) => r.abort());
  await simular(c);
  const p = await c.newPage();
  return { c, p };
}
const tocarPin = async (p, cifras) => { for (const c of cifras) { await p.click(`.tecla-pin[aria-label="${PIN[Number(c)]}"]`); await p.waitForTimeout(60); } };
const local = (p, llave) => p.evaluate((k) => localStorage.getItem(k), llave);
const aCasa = (p) => p.waitForSelector('.casa, .mundo, .familia', { timeout: 30000 });

const servidor = await servir();
const navegador = await chromium.launch();
try {
  // 1. El QR de la tarjeta del niño abre directo el PIN.
  {
    const { c, p } = await nuevo(navegador);
    await p.goto(url('/t/SNJ-7K4P'));
    await p.waitForSelector('.teclado-pin', { timeout: 30000 });
    comprobar(ruta(p) === '/clave', 'el QR /t/SNJ-7K4P abre directo /clave (el PIN), sin pedir el código ni las caras');
    comprobar((await p.locator('.cara').count()) === 0, 'no muestra las caras del grupo');
    await tocarPin(p, '123');
    await p.waitForSelector('.es-errado');
    comprobar(llamadas.at(-1)?.p_codigo === 'SNJ-7K4P' && llamadas.at(-1)?.p_pin === '123', 'se pregunta con el código del QR y las tres imágenes');
    comprobar(!/no existe|bloquead/i.test(await p.evaluate(() => document.body.innerText)), 'un PIN errado no dice "no existe" ni "bloqueado"');
    await p.waitForSelector('.ranura:not(.ranura--llena)', { timeout: 5000 });
    await tocarPin(p, '172');
    await p.waitForSelector('.es-bien', { timeout: 10000 });
    comprobar(/Sara/.test(await p.evaluate(() => document.querySelector('.nino--clave')?.innerText ?? '')), 'al acertar saluda a Sara (su apodo llega con la respuesta)');
    await aCasa(p);
    const perfiles = JSON.parse((await local(p, 'pc_perfiles_v1')) ?? '[]');
    comprobar(perfiles.length === 1 && perfiles[0].id === 's1' && perfiles[0].apodo === 'Sara' && !!perfiles[0].huella, 'Sara queda guardada en el celular (con huella del PIN para entrar sin red)');
    comprobar((await local(p, 'pc_nino_activo_v1')) === 's1', 'queda marcada como niña activa para el mundo 3D');
    comprobar(!JSON.stringify(perfiles).includes('SNJ'), 'el código no se guarda en el celular');
    await c.close();
  }

  // 2. La misma ruta en minúscula y sin guion también sirve.
  {
    const { c, p } = await nuevo(navegador);
    await p.goto(url('/t/snj7k4p'));
    await p.waitForSelector('.teclado-pin', { timeout: 30000 });
    await tocarPin(p, '123');
    await p.waitForSelector('.es-errado');
    comprobar(llamadas.at(-1)?.p_codigo === 'SNJ-7K4P', '/t/snj7k4p se normaliza a SNJ-7K4P');
    await c.close();
  }

  // 3. Escribir el código con el teclado de la pantalla "Entrar con mi tarjeta".
  {
    const { c, p } = await nuevo(navegador);
    await p.goto(url('/'));
    await p.waitForSelector('text=Entrar con mi tarjeta', { timeout: 30000 });
    await p.click('text=Entrar con mi tarjeta');
    await p.waitForSelector('.teclado-codigo');
    await p.click('text=La tarjeta tiene el código del niño');
    await p.waitForSelector('.tarjeta__casillas--nino');
    comprobar(ruta(p) === '/tarjeta/codigo', 'la pantalla del código del niño tiene su dirección');
    const teclas = async () => (await p.locator('.teclado-codigo button:not(.teclado-codigo__borrar)').allTextContents()).map((t) => t.trim());
    const sigla = await teclas();
    comprobar(!['I', 'L', 'O'].some((x) => sigla.includes(x)) && sigla.includes('S') && sigla.length === 23, 'para la sigla el teclado no ofrece I, L ni O');
    for (const l of 'SNJ') await p.click(`.teclado-codigo button:text-is("${l}")`);
    const resto = await teclas();
    comprobar(resto.join('') === 'CDFGHJKMNPQRTVWX34679', 'para las 4 últimas ofrece solo los 21 símbolos sin vocales');
    const ancho = await p.evaluate(() => document.querySelector('.tarjeta__casillas--nino').scrollWidth <= window.innerWidth);
    comprobar(ancho, 'las siete casillas caben a 390 px');
    comprobar(await p.locator('.tarjeta__seguir').isDisabled(), '"Seguir" espera a las siete casillas');
    for (const l of '7K4P') await p.click(`.teclado-codigo button:text-is("${l}")`);
    await p.click('.tarjeta__seguir');
    await p.waitForSelector('.teclado-pin');
    comprobar(ruta(p) === '/clave', 'escrito el código, sigue la pantalla del PIN');
    await tocarPin(p, '172');
    await p.waitForSelector('.es-bien', { timeout: 10000 });
    await aCasa(p);
    comprobar(llamadas.at(-1)?.p_codigo === 'SNJ-7K4P', 'entra con el código escrito a mano');
    await c.close();
  }

  // 4. Un código que no existe responde igual que un PIN errado.
  {
    const { c, p } = await nuevo(navegador);
    await p.goto(url('/t/SNJ-ZZZZ'));
    await p.waitForSelector('.teclado-pin', { timeout: 30000 });
    await tocarPin(p, '172');
    await p.waitForSelector('.es-errado');
    comprobar(!/no existe/i.test(await p.evaluate(() => document.body.innerText)), 'código inexistente: solo "intenta otra vez", nunca "no existe"');
    await c.close();
  }

  // 5. La entrada por código de grupo (5 letras) sigue funcionando.
  {
    const { c, p } = await nuevo(navegador);
    await p.goto(url('/t/K7M2P'));
    await p.waitForSelector('.nino--caras', { timeout: 30000 });
    comprobar(ruta(p) === '/tarjeta/quien', 'el QR de grupo /t/K7M2P sigue llevando a las caras');
    await p.click('.cara:has-text("Sara")');
    await p.waitForSelector('.teclado-pin');
    await tocarPin(p, '172');
    await p.waitForSelector('.es-bien', { timeout: 10000 });
    await aCasa(p);
    comprobar(true, 'y con el PIN entra como antes');
    await c.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(fallos.length ? `\n${fallos.length} FALLAS` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
