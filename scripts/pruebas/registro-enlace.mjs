// Registro de docentes por enlace (migración 029) con Supabase simulado (no sale a la red): pantalla
// pública /adultos/registro, confirmación del correo (type=signup) y tarjeta «Enlace de registro» del
// coordinador y del dueño. A 390 × 844 y capturas.
// Uso: `npm run build`, luego `PUERTO=4332 node scripts/pruebas/registro-enlace.mjs`.
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const url = (r) => new URL(r, URL_APP).href;
const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const ruta = (p) => new URL(p.url()).pathname;
const CODIGO = 'ABCDEFGHJKMN';
const SIN_MIGRACION = { status: 404, json: { code: 'PGRST202', message: 'Could not find the function public.consultar_enlace_registro' } };

async function abrir(navegador, { sesion, extra, ancho = 390 } = {}) {
  const c = await navegador.newContext({ viewport: { width: ancho, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', permissions: ['clipboard-read', 'clipboard-write'] });
  if (sesion) await c.addInitScript(([k, v]) => { if (!sessionStorage.sembrado) { localStorage.setItem(k, v); sessionStorage.sembrado = '1'; } }, [LLAVE_ADULTO, JSON.stringify(sesion)]);
  const pedidos = await simularSupabase(c, extra);
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !/Failed to load resource|ERR_INTERNET/.test(m.text()) && errores.push(m.text()));
  return { c, p, pedidos, errores };
}

const medir = (p) => p.evaluate(() => ({
  desborde: document.documentElement.scrollWidth > innerWidth,
  toque: Math.min(99, ...[...document.querySelectorAll('main a, main button, main input, main select, nav a, header a, header button')].filter((b) => b.offsetParent && b.type !== 'checkbox').map((b) => { const q = b.getBoundingClientRect(); return Math.min(q.width, q.height); })),
}));

/** Responde la consulta pública del enlace. */
const consulta = (respuesta) => (u) => (u.pathname === '/rest/v1/rpc/consultar_enlace_registro' ? respuesta : null);

const ENLACE = { id: 'e1', colegio_id: 'c1', codigo: CODIGO, creado: new Date().toISOString(), vence: new Date(Date.now() + 20 * 864e5).toISOString(), cupo: 30, usados: 4, activo: true, vigente: true };
const ENLACE_VIEJO = { id: 'e0', colegio_id: 'c1', codigo: 'PQRSTUVWXYZ2', creado: '2026-10-01T10:00:00Z', vence: '2026-11-01T10:00:00Z', cupo: 5, usados: 5, activo: true, vigente: false };

const servidor = await servir();
const navegador = await chromium.launch();
try {
  // 1. Pantalla pública con un enlace que sirve: validaciones, registro y «revise su correo».
  {
    const { c, p, pedidos, errores } = await abrir(navegador, {
      extra: (u, q) => consulta({ json: { sirve: true, colegio: 'I.E. Prueba' } })(u) ?? (u.pathname === '/auth/v1/signup' ? { json: { id: 'nuevo', email: JSON.parse(q.postData()).email } } : null),
    });
    await p.goto(url(`/adultos/registro?codigo=${CODIGO.toLowerCase().replace(/(.{4})/g, '$1-')}`));
    await p.waitForSelector('h1:has-text("Crear mi cuenta")');
    await p.waitForSelector('#reg-nombre');
    const consultado = pedidos.find((x) => x.ruta === '/rest/v1/rpc/consultar_enlace_registro');
    comprobar(consultado && JSON.parse(consultado.cuerpo).p_codigo === CODIGO, 'el código se limpia (mayúsculas, sin guiones) antes de consultarlo');
    comprobar(consultado && !consultado.auth, 'la consulta es pública: sin sesión ni token');
    comprobar((await p.locator('main').textContent()).includes('I.E. Prueba'), 'muestra el nombre del colegio y nada más');
    const m = await medir(p);
    comprobar(!m.desborde && m.toque >= 48, `registro sin desborde, toque mínimo ${Math.round(m.toque)}`);
    await p.screenshot({ path: `${CAPTURAS}/registro-enlace-formulario-390.png`, fullPage: true });
    await p.click('button:has-text("Crear mi cuenta")');
    const avisos = [await p.locator('#reg-nombre-error').textContent(), await p.locator('#reg-correo-error').textContent(), await p.locator('#reg-clave-error').textContent()];
    comprobar(avisos[0] === 'Escriba su nombre.' && avisos[1] === 'Escriba su correo.' && avisos[2].includes('al menos 8'), 'vacío: un aviso bajo cada campo');
    comprobar((await p.locator('#reg-acepto-error').textContent()).includes('política de privacidad'), 'sin aceptar la política no se crea la cuenta');
    comprobar(!pedidos.some((x) => x.ruta.startsWith('/auth/v1/signup')), 'con errores no se manda nada a Auth');
    await p.fill('#reg-nombre', 'Marta Pérez');
    await p.fill('#reg-correo', 'sin arroba');
    await p.fill('#reg-clave', 'corta');
    await p.click('button:has-text("Crear mi cuenta")');
    comprobar((await p.locator('#reg-correo-error').textContent()).includes('Revise el correo'), 'correo mal escrito: aviso bajo el campo');
    await p.fill('#reg-correo', 'Marta@colegio.edu.co');
    await p.fill('#reg-clave', 'una clave larga');
    await p.click('.casilla');
    comprobar(await p.locator('a:has-text("Leer la política")').getAttribute('href') === '/privacidad/', 'la política de privacidad existente tiene su enlace');
    await p.click('button:has-text("Crear mi cuenta")');
    await p.waitForSelector('h1:has-text("Revise su correo")');
    const alta = pedidos.find((x) => x.ruta.startsWith('/auth/v1/signup'));
    const cuerpo = alta ? JSON.parse(alta.cuerpo) : {};
    comprobar(alta && decodeURIComponent(alta.ruta).includes(`redirect_to=${URL_APP}adultos`) && !decodeURIComponent(alta.ruta).includes('adultos/'), 'la confirmación del correo vuelve a /adultos');
    comprobar(cuerpo.data?.codigo_registro === CODIGO && cuerpo.data?.nombre === 'Marta Pérez' && cuerpo.email === 'Marta@colegio.edu.co', 'el registro manda el código, el nombre y el correo');
    comprobar(!JSON.stringify(cuerpo).match(/rol|role|colegio_id/), 'el cliente no manda rol ni colegio: los pone el servidor');
    comprobar((await p.locator('main').textContent()).includes('Si Marta@colegio.edu.co puede registrarse'), '«revise su correo» no dice si el correo ya tenía cuenta');
    await p.screenshot({ path: `${CAPTURAS}/registro-enlace-correo-390.png` });
    comprobar(!errores.length, `sin errores de consola ${errores.join(' | ')}`);
    await c.close();
  }

  // 2. Enlace que ya no sirve (vencido, lleno, desactivado o inexistente: la base no distingue).
  {
    const { c, p } = await abrir(navegador, { extra: consulta({ json: { sirve: false } }) });
    await p.goto(url(`/adultos/registro?codigo=${CODIGO}`));
    await p.waitForSelector('h1:has-text("Este enlace ya no sirve")');
    comprobar((await p.locator('main').textContent()).includes('coordinación'), 'enlace vencido o lleno: pide uno nuevo a la coordinación');
    comprobar(await p.locator('#reg-nombre').count() === 0, 'y no deja escribir el formulario');
    await p.screenshot({ path: `${CAPTURAS}/registro-enlace-vencido-390.png` });
    await p.click('button:has-text("Escribir otro código")');
    await p.waitForSelector('#codigo');
    await p.fill('#codigo', 'corto');
    await p.click('button:has-text("Continuar")');
    comprobar((await p.locator('#codigo-error').textContent()).includes('12 letras y números'), 'un código incompleto se avisa sin consultar');
    await c.close();
  }

  // 3. Sin código en la dirección se escribe a mano; con la sesión de otra persona abierta se va a su inicio.
  {
    const { c, p, pedidos } = await abrir(navegador, { extra: consulta({ json: { sirve: true, colegio: 'I.E. Prueba' } }) });
    await p.goto(url('/adultos/registro'));
    await p.waitForSelector('#codigo');
    comprobar(!pedidos.some((x) => x.ruta.includes('consultar_enlace_registro')), 'sin código no se consulta nada');
    await p.fill('#codigo', 'abcd efgh-jkmn');
    await p.click('button:has-text("Continuar")');
    await p.waitForSelector('#reg-nombre');
    comprobar(true, 'el código escrito a mano (con espacios y guiones) abre el formulario');
    await c.close();
  }
  {
    const { c, p } = await abrir(navegador, { sesion: sesionAdulto('docente'), extra: consulta({ json: { sirve: true, colegio: 'I.E. Prueba' } }) });
    await p.goto(url(`/adultos/registro?codigo=${CODIGO}`));
    await p.waitForSelector('h1:has-text("Hoy")');
    comprobar(ruta(p) === '/docente', 'con la sesión abierta, el registro lleva al inicio de su rol');
    await c.close();
  }

  // 4. Sin la migración 029: aviso amable en la pantalla pública.
  {
    const { c, p } = await abrir(navegador, { extra: consulta(SIN_MIGRACION) });
    await p.goto(url(`/adultos/registro?codigo=${CODIGO}`));
    await p.waitForSelector('h1:has-text("Registro no disponible")');
    comprobar((await p.locator('main').textContent()).includes('invitación por correo'), 'sin migración: avisa y ofrece la invitación por correo');
    await p.screenshot({ path: `${CAPTURAS}/registro-enlace-sin-migracion-390.png` });
    await c.close();
  }

  // 5. El gancho rechaza el registro (el enlace se llenó o venció después de abrir la página).
  {
    const { c, p } = await abrir(navegador, {
      extra: (u) => consulta({ json: { sirve: true, colegio: 'I.E. Prueba' } })(u) ?? (u.pathname === '/auth/v1/signup' ? { status: 400, json: { code: 400, error_code: 'unexpected_failure', msg: 'Para crear una cuenta hace falta una invitación o un enlace de registro vigente' } } : null),
    });
    await p.goto(url(`/adultos/registro?codigo=${CODIGO}`));
    await p.waitForSelector('#reg-nombre');
    await p.fill('#reg-nombre', 'Marta');
    await p.fill('#reg-correo', 'marta@colegio.edu.co');
    await p.fill('#reg-clave', 'una clave larga');
    await p.click('.casilla');
    await p.click('button:has-text("Crear mi cuenta")');
    await p.waitForSelector('[role="alert"]:has-text("ya no sirve")');
    comprobar(await p.locator('h1:has-text("Revise su correo")').count() === 0, 'cupo lleno o enlace vencido al enviar: lo dice y no finge que salió el correo');
    await c.close();
  }

  // 6. Confirmación del correo: vuelve a /adultos con type=signup, se crea el perfil y entra.
  {
    let aceptada = false;
    const { c, p, pedidos, errores } = await abrir(navegador, {
      extra: (u) => {
        if (u.pathname === '/rest/v1/rpc/mi_perfil') return { json: aceptada ? { rol: 'docente', nombre: 'Marta Pérez', colegio_id: 'c1', activo: true } : null };
        if (u.pathname === '/rest/v1/rpc/aceptar_invitacion') { aceptada = true; return { json: 'docente' }; }
        return null;
      },
    });
    await p.goto(url('/adultos#access_token=falso-docente&refresh_token=r&expires_in=3600&token_type=bearer&type=signup'));
    await p.waitForSelector('h1:has-text("Hoy")');
    comprobar(ruta(p) === '/docente', `al confirmar el correo entra a su inicio de docente (${ruta(p)})`);
    comprobar(pedidos.some((x) => x.ruta === '/rest/v1/rpc/aceptar_invitacion'), 'la confirmación pide al servidor crear el perfil (aceptar_invitacion)');
    comprobar(!p.url().includes('access_token'), 'el token del enlace se borra de la dirección');
    comprobar(!errores.length, `sin errores de consola ${errores.join(' | ')}`);
    await c.close();
  }
  {
    // El enlace venció entre el registro y la confirmación: el servidor no crea el perfil.
    const { c, p } = await abrir(navegador, {
      extra: (u) => (u.pathname === '/rest/v1/rpc/mi_perfil' ? { json: null } : u.pathname === '/rest/v1/rpc/aceptar_invitacion' ? { json: null } : u.pathname === '/auth/v1/user' ? { json: { email: 'marta@colegio.edu.co' } } : null),
    });
    await p.goto(url('/adultos#access_token=falso-nadie&refresh_token=r&expires_in=3600&type=signup'));
    await p.waitForSelector('h1:has-text("Su cuenta no tiene acceso")');
    comprobar((await p.locator('main').textContent()).includes('se llenara'), 'sin perfil tras confirmar: explica que el enlace pudo vencer o llenarse');
    await p.screenshot({ path: `${CAPTURAS}/registro-enlace-sin-acceso-390.png` });
    await c.close();
  }
  {
    const { c, p } = await abrir(navegador);
    await p.goto(url('/adultos#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired'));
    await p.waitForSelector('h1:has-text("La invitación ya no sirve")');
    comprobar((await p.locator('main').textContent()).includes('vuelva a registrarse'), 'enlace de confirmación vencido: lo dice y ofrece volver a registrarse');
    await p.click('a:has-text("Entrar con mi contraseña")');
    await p.waitForSelector('h1:has-text("Entrar")');
    comprobar(ruta(p) === '/adultos', 'y lleva a entrar con la contraseña');
    await c.close();
  }

  // 7. Tarjeta del coordinador: crear, copiar, ver cupo y vencimiento, desactivar.
  {
    let lista = [ENLACE_VIEJO];
    const { c, p, pedidos, errores } = await abrir(navegador, {
      sesion: sesionAdulto('coordinador', { perfil: { rol: 'coordinador', nombre: 'Rosa Rectora', colegio_id: 'c1' } }),
      extra: (u, q) => {
        if (u.pathname === '/rest/v1/rpc/lista_enlaces_registro') return { json: lista };
        if (u.pathname === '/rest/v1/rpc/crear_enlace_registro') { lista = [ENLACE, ...lista]; return { json: { id: 'e1', codigo: CODIGO, vence: ENLACE.vence, cupo: 30 } }; }
        if (u.pathname === '/rest/v1/rpc/desactivar_enlace_registro') { lista = lista.map((e) => (e.id === JSON.parse(q.postData()).p_id ? { ...e, activo: false, vigente: false } : e)); return { json: null }; }
        if (u.pathname === '/rest/v1/colegios') return { json: [{ id: 'c1', nombre: 'I.E. Prueba', municipio: 'Los Patios', convenio: null }] };
        return null;
      },
    });
    await p.goto(url('/colegio/docentes'));
    await p.waitForSelector('h2:has-text("Enlace de registro")');
    comprobar(await p.locator('h2:has-text("Invitar docente")').count() === 1, 'la invitación por correo sigue junto a la tarjeta');
    comprobar((await p.locator('main').textContent()).includes('Usado por 5 de 5') && (await p.locator('li:has-text("5 de 5") >> text=Vencido').count()) === 1, 'un enlace viejo muestra su uso y su estado vencido');
    await p.click('button:has-text("Crear enlace")');
    await p.waitForSelector(`text=${CODIGO.replace(/(.{4})(?=.)/g, '$1-')}`);
    const crear = pedidos.find((x) => x.ruta === '/rest/v1/rpc/crear_enlace_registro');
    const args = crear ? JSON.parse(crear.cuerpo) : {};
    comprobar(args.p_dias === 30 && args.p_cupo === 30 && args.p_colegio === null, 'crea por 30 días y 30 docentes, sin elegir colegio (es el suyo)');
    comprobar((await p.locator('main').textContent()).includes('Usado por 4 de 30'), 'muestra el cupo y los usados');
    await p.screenshot({ path: `${CAPTURAS}/registro-enlace-tarjeta-coordinador-390.png`, fullPage: true });
    await p.click('button:has-text("Copiar enlace")');
    await p.waitForSelector('text=Enlace copiado');
    const copiado = await p.evaluate(() => navigator.clipboard.readText());
    comprobar(copiado === `${new URL(URL_APP).origin}/adultos/registro?codigo=${CODIGO}`, 'copia la dirección completa del enlace');
    await p.locator('li:has-text("4 de 30") >> button:has-text("Desactivar")').click();
    await p.click('button:has-text("Sí, desactivar")');
    await p.waitForSelector('text=ya no deja registrarse');
    const baja = pedidos.find((x) => x.ruta === '/rest/v1/rpc/desactivar_enlace_registro');
    comprobar(baja && JSON.parse(baja.cuerpo).p_id === 'e1', 'desactivar llama a la base con el enlace elegido');
    comprobar(await p.locator('li:has-text("4 de 30") >> text=Desactivado').count() === 1, 'el enlace queda marcado como desactivado');
    const m = await medir(p);
    const toqueTarjeta = await p.evaluate(() => Math.min(99, ...[...document.querySelectorAll('.registro-enlace button, .registro-enlace select')].filter((b) => b.offsetParent).map((b) => { const q = b.getBoundingClientRect(); return Math.min(q.width, q.height); })));
    comprobar(!m.desborde && toqueTarjeta >= 48, `coordinador sin desborde, toque mínimo de la tarjeta ${Math.round(toqueTarjeta)}`);
    comprobar(!errores.length, `sin errores de consola ${errores.join(' | ')}`);
    await c.close();
  }

  // 8. Tarjeta del dueño: el colegio va en la llamada.
  {
    const { c, p, pedidos } = await abrir(navegador, {
      sesion: sesionAdulto('dueno', { perfil: { rol: 'dueno', nombre: 'Manuel', colegio_id: null } }),
      extra: (u) => {
        if (u.pathname === '/rest/v1/rpc/lista_enlaces_registro') return { json: [ENLACE] };
        if (u.pathname === '/rest/v1/rpc/crear_enlace_registro') return { json: { id: 'e2', codigo: 'BCDEFGHJKMNP', vence: ENLACE.vence, cupo: 10 } };
        if (u.pathname === '/rest/v1/colegios') return { json: [{ id: 'c1', nombre: 'I.E. Prueba', municipio: 'Los Patios', convenio: null, activo: true }] };
        return null;
      },
    });
    await p.goto(url('/plataforma/colegios/c1'));
    await p.waitForSelector('h2:has-text("Enlace de registro")');
    await p.selectOption('#enlace-cupo', '10');
    await p.selectOption('#enlace-dias', '14');
    await p.click('button:has-text("Crear enlace")');
    await p.waitForSelector('text=Enlace creado');
    const crear = pedidos.find((x) => x.ruta === '/rest/v1/rpc/crear_enlace_registro');
    const args = crear ? JSON.parse(crear.cuerpo) : {};
    comprobar(args.p_colegio === 'c1' && args.p_dias === 14 && args.p_cupo === 10, 'el dueño crea el enlace de ese colegio con la duración y el cupo elegidos');
    comprobar(pedidos.some((x) => x.ruta === '/rest/v1/rpc/lista_enlaces_registro' && JSON.parse(x.cuerpo).p_colegio === 'c1'), 'y solo lista los de ese colegio');
    await p.screenshot({ path: `${CAPTURAS}/registro-enlace-tarjeta-dueno-390.png`, fullPage: true });
    await c.close();
  }

  // 9. Sin la migración 029 la tarjeta no se muestra y lo demás sigue igual.
  {
    const { c, p, errores } = await abrir(navegador, {
      sesion: sesionAdulto('coordinador', { perfil: { rol: 'coordinador', nombre: 'Rosa Rectora', colegio_id: 'c1' } }),
      extra: (u) => {
        if (u.pathname === '/rest/v1/rpc/lista_enlaces_registro') return { status: 404, json: { code: 'PGRST202', message: 'Could not find the function public.lista_enlaces_registro' } };
        if (u.pathname === '/rest/v1/colegios') return { json: [{ id: 'c1', nombre: 'I.E. Prueba', municipio: 'Los Patios', convenio: null }] };
        return null;
      },
    });
    await p.goto(url('/colegio/docentes'));
    await p.waitForSelector('h2:has-text("Invitar docente")');
    await p.waitForTimeout(400);
    comprobar(await p.locator('h2:has-text("Enlace de registro")').count() === 0, 'sin migración la tarjeta no se muestra');
    comprobar(!errores.length, `sin errores de consola ${errores.join(' | ')}`);
    await c.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(fallos.length ? `\n${fallos.length} fallas` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
