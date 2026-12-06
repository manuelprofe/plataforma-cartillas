// Única capa que lee y escribe el progreso del estudiante. Guarda en el aparato, un progreso
// por perfil (varios niños y un invitado en el mismo celular), y anota en una cola lo que los
// niños con cuenta deben subir a Supabase (lo sube src/nube.ts, que se carga bajo demanda).
// El progreso de siempre (`pc_progreso_v4`) es el del invitado: lo que había no se mueve.
import { useSyncExternalStore } from 'react';
/**
 * Calcomanías de cada conducta: una por conducta, contadas por tipo (decisión de Manuel, 24 nov
 * 2026, biblia de Cuaderno Vivo). Un niño de 5 años cuenta calcomanías, no suma puntos.
 * El campo se sigue llamando `estrellas` por compatibilidad con lo guardado y con la base.
 */
export const ESCALA = {
    completar: 1,
    pronunciar: 1,
    mejorar: 1,
    autoevaluar: 1,
    participar: 1,
    colaborar: 1,
};
/** Puntos de antes (10 y 15 por conducta) que equivalen a una calcomanía, para lo ya guardado. */
const PUNTOS_POR_CALCOMANIA = 12.5;
const CLAVE = 'pc_progreso_v4';
/** Progreso de antes de la opción B (estrellas por misión, sin registro). Se lee una vez y no se borra. */
const CLAVE_V3 = 'pc_progreso_v3';
const VACIO = { estrellas: 0, registro: [], vistas: [], misiones: {}, album: [], ayudados: [], repasar: [] };
/**
 * Cuánto vale una estrella de antes en la escala nueva. Las estelas pedían 12, 26 y 40 y ahora
 * piden 100, 225 y 350 (herramientas/construir_bosque.py): 350 / 40 es la mayor de esas
 * razones, así que con ella toda estela que ya estaba abierta sigue abierta.
 */
const CAMBIO_V3 = 8.75;
/** Perfil que juega sin tarjeta. Su progreso vive solo en el aparato. */
export const INVITADO = 'invitado';
const CLAVE_ACTIVO = 'pc_activo_v1';
/**
 * Sala de juegos del docente (/jugar/…): el adulto prueba o proyecta un juego sin tocar el
 * progreso de ningún niño. Juega un perfil que vive solo en memoria y nunca sube a la nube.
 */
export const PRUEBA = 'prueba-docente';
const enSala = typeof location !== 'undefined' && location.pathname.startsWith('/jugar/');
const claveDe = (perfil) => (perfil === INVITADO ? CLAVE : `${CLAVE}:${perfil}`);
/**
 * Cuántas calcomanías hay: cada reconocimiento es una, aunque se haya guardado con los puntos de
 * antes. Lo de antes de la opción B (`anterior`) se pasa de puntos a calcomanías.
 */
const sumar = (registro) => registro.reduce((a, e) => a + (e.conducta === 'anterior' ? Math.max(1, Math.round(e.estrellas / PUNTOS_POR_CALCOMANIA)) : 1), 0);
/** Fecha local sin hora, AAAA-MM-DD. */
export const diaDe = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const hoy = () => diaDe(new Date());
/**
 * Pasa el progreso anterior a la escala de la tesis sin que nadie pierda nada: cada misión ya
 * completada vale lo que valdría hoy (completar, mejorar si la repitió mejor, autoevaluarse si
 * eligió carita). Las de pronunciar se reconocen al cargar la cartilla (`reconocerVoz`), que es
 * quien sabe cuáles misiones son de voz. Si aun así la suma quedara por debajo de lo que
 * tenía llevado a la escala nueva, la diferencia se conserva como `anterior`.
 */
export function migrarV3(viejo) {
    const registro = [];
    for (const [mision, r] of Object.entries(viejo.misiones ?? {})) {
        registro.push({ conducta: 'completar', estrellas: ESCALA.completar, mision, origen: 'app' });
        if (r.mejoras)
            registro.push({ conducta: 'mejorar', estrellas: ESCALA.mejorar, mision, origen: 'app' });
        if (r.autoeval)
            registro.push({ conducta: 'autoevaluar', estrellas: ESCALA.autoevaluar, mision, origen: 'app' });
    }
    // `anterior` guarda puntos de la escala de entonces; `sumar` los pasa a calcomanías.
    const puntos = registro.length * PUNTOS_POR_CALCOMANIA;
    const falta = Math.ceil((viejo.estrellas ?? 0) * CAMBIO_V3 - puntos);
    if (falta >= PUNTOS_POR_CALCOMANIA / 2)
        registro.push({ conducta: 'anterior', estrellas: falta, origen: 'app' });
    return { ...VACIO, ...viejo, registro, estrellas: sumar(registro) };
}
function leer(perfil) {
    try {
        const crudo = localStorage.getItem(claveDe(perfil));
        if (crudo) {
            const p = { ...VACIO, ...JSON.parse(crudo) };
            // Lo guardado con puntos se vuelve a contar en calcomanías.
            return { ...p, estrellas: sumar(p.registro ?? []) };
        }
        if (perfil !== INVITADO)
            return VACIO;
        const anterior = localStorage.getItem(CLAVE_V3);
        if (anterior) {
            const migrado = migrarV3(JSON.parse(anterior));
            try {
                localStorage.setItem(CLAVE, JSON.stringify(migrado));
            }
            catch {
                // Sin espacio para guardar: igual se juega con lo migrado; la copia vieja sigue ahí.
            }
            return migrado;
        }
    }
    catch {
        // Almacenamiento bloqueado o dañado: se empieza de cero sin romper la app.
    }
    return VACIO;
}
function leerActivo() {
    if (enSala)
        return { perfil: PRUEBA, actividad: 0 };
    try {
        const a = JSON.parse(localStorage.getItem(CLAVE_ACTIVO) ?? 'null');
        if (a && typeof a.perfil === 'string')
            return { perfil: a.perfil, actividad: Number(a.actividad) || 0 };
    }
    catch {
        // Dañado o bloqueado: juega el invitado.
    }
    return { perfil: INVITADO, actividad: 0 };
}
let { perfil: activo, actividad } = leerActivo();
let estado = leer(activo);
const oyentes = new Set();
function guardarActivo() {
    if (enSala)
        return;
    try {
        localStorage.setItem(CLAVE_ACTIVO, JSON.stringify({ perfil: activo, actividad }));
    }
    catch {
        // Sin almacenamiento: el perfil activo dura lo que dure la pestaña.
    }
}
/** Escribe el progreso de un perfil; si es el activo, también lo pinta. */
function escribir(perfil, nuevo) {
    if (perfil === activo)
        estado = nuevo;
    if (perfil !== PRUEBA) {
        try {
            localStorage.setItem(claveDe(perfil), JSON.stringify(nuevo));
        }
        catch {
            // Sin almacenamiento el progreso vive solo en memoria durante la sesión.
        }
    }
    if (perfil === activo)
        oyentes.forEach((f) => f());
}
const guardar = (nuevo) => escribir(activo, nuevo);
/** Perfil que está jugando ahora. */
export const perfilActivo = () => activo;
export function useActivo() {
    return useSyncExternalStore((f) => {
        oyentes.add(f);
        return () => oyentes.delete(f);
    }, () => activo);
}
/** Cambia de jugador. El progreso de cada perfil queda guardado aparte. */
export function usarPerfil(perfil) {
    activo = perfil;
    estado = leer(perfil);
    actividad = Date.now();
    guardarActivo();
    oyentes.forEach((f) => f());
    if (misionesDeVoz.length)
        reconocerVoz(misionesDeVoz);
}
/** Progreso guardado de un perfil, sin cambiar de jugador (resumen de la familia, sumar invitado). */
export const progresoDe = (perfil) => (perfil === activo ? estado : leer(perfil));
/** Anota que alguien está usando la app (para volver a preguntar quién juega tras un rato quieto). */
export function marcarActividad() {
    const ahora = Date.now();
    if (ahora - actividad < 30000)
        return;
    actividad = ahora;
    guardarActivo();
}
/** Momento del último uso (milisegundos). */
export const ultimaActividad = () => actividad;
/** Quita del aparato el progreso de un perfil (no el de su cuenta). */
export function olvidarProgreso(perfil) {
    try {
        localStorage.removeItem(claveDe(perfil));
        localStorage.removeItem(respaldoDe(perfil));
    }
    catch {
        // Almacenamiento bloqueado: no hay nada que borrar.
    }
    if (perfil === activo)
        usarPerfil(INVITADO);
}
const CLAVE_COLA = 'pc_cola_v1';
let cartillaId = '';
/** La cartilla que se está jugando (su id va en cada envío). */
export function fijarCartilla(id) {
    cartillaId = id;
}
export const cartillaActual = () => cartillaId;
export function leerCola() {
    try {
        const c = JSON.parse(localStorage.getItem(CLAVE_COLA) ?? '[]');
        return Array.isArray(c) ? c : [];
    }
    catch {
        return [];
    }
}
function guardarCola(cola) {
    try {
        if (cola.length)
            localStorage.setItem(CLAVE_COLA, JSON.stringify(cola));
        else
            localStorage.removeItem(CLAVE_COLA);
    }
    catch {
        // Sin almacenamiento la cola vive en memoria: se pierde al cerrar, el progreso local no.
    }
}
const nuevoId = () => (typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`);
function encolar(envio, estudiante = activo) {
    if (estudiante === INVITADO || estudiante === PRUEBA || !cartillaId)
        return;
    guardarCola([...leerCola(), { id: nuevoId(), estudiante, cartilla: cartillaId, ...envio }]);
}
/** El servidor ya lo guardó (o no lo aceptará nunca): sale de la cola. */
export function quitarDeCola(id) {
    guardarCola(leerCola().filter((e) => e.id !== id));
}
/** El adulto descarta lo que un niño tenía pendiente de subir (al quitarlo de este celular). */
export function descartarDeCola(estudiante) {
    guardarCola(leerCola().filter((e) => e.estudiante !== estudiante));
}
/** Un intento fallido que no fue por falta de red. */
export function anotarIntento(id) {
    guardarCola(leerCola().map((e) => (e.id === id ? { ...e, intentos: (e.intentos ?? 0) + 1 } : e)));
}
export function useProgreso() {
    return useSyncExternalStore((f) => {
        oyentes.add(f);
        return () => oyentes.delete(f);
    }, () => estado);
}
export function marcarVista(escena) {
    if (!estado.vistas.includes(escena))
        guardar({ ...estado, vistas: [...estado.vistas, escena] });
}
export function fijarDestino(mision) {
    guardar({ ...estado, destino: mision });
}
export function elegirHeroe(id) {
    guardar({ ...estado, heroe: id });
}
export function elegirEstela(id) {
    guardar({ ...estado, estela: id });
}
/** Pone una pieza en su ranura, o la quita si no se da ninguna. Queda como vista. */
export function ponerAccesorio(ranura, id) {
    const vistos = estado.accesoriosVistos ?? [];
    guardar({
        ...estado,
        accesorios: { ...estado.accesorios, [ranura]: id },
        accesoriosVistos: id && !vistos.includes(id) ? [...vistos, id] : vistos,
    });
}
/** Guarda una palabra en el álbum. Devuelve si era nueva. */
export function agregarAlAlbum(palabra) {
    if (estado.album.some((p) => p.en === palabra.en))
        return false;
    guardar({ ...estado, album: [...estado.album, palabra] });
    return true;
}
export function fijarEncargo(habitante) {
    if (estado.encargo !== habitante)
        guardar({ ...estado, encargo: habitante });
}
export function marcarAyudado(habitante) {
    if (!estado.ayudados.includes(habitante))
        guardar({ ...estado, ayudados: [...estado.ayudados, habitante], encargo: undefined });
}
/** Agrega reconocimientos al registro. Es la única forma de cambiar las estrellas: solo suma. */
function conEstrellas(base, nuevas) {
    if (!nuevas.length)
        return base;
    const registro = [...base.registro, ...nuevas];
    return { ...base, registro, estrellas: sumar(registro) };
}
const yaTiene = (conducta, mision, dia) => estado.registro.some((e) => e.conducta === conducta && e.mision === mision && (dia === undefined || e.dia === dia));
// Si en la práctica que se acaba de anotar alguna palabra salió de la lista de repaso.
// `anotarPractica` se llama justo antes de `registrarMision`, que lo reconoce como mejora.
let salioDeRepasar = false;
/**
 * Anota cómo le fue con cada palabra de una misión: las que le costaron quedan para repasar
 * y las que salieron sin tropiezo se quitan de esa lista. Es para el resumen de la familia
 * y del docente; nunca quita estrellas.
 */
export function anotarPractica(bien, costaron) {
    const fuera = new Set(bien.map((p) => p.en));
    const quedan = estado.repasar.filter((p) => !fuera.has(p.en));
    salioDeRepasar = quedan.length < estado.repasar.length;
    const nuevas = costaron.filter((p) => !quedan.some((q) => q.en === p.en));
    const salieron = estado.repasar.filter((p) => fuera.has(p.en)).map((p) => p.en);
    const superadas = [...new Set([...(estado.superadas ?? []), ...salieron])];
    guardar({ ...estado, repasar: [...quedan, ...nuevas], superadas });
}
/**
 * Registra una misión terminada y devuelve lo que se reconoce (cada cosa, una vez por misión):
 * completarla la primera vez; pronunciar, si el juego dice que hubo intento de voz; y corregir y
 * mejorar, si la repitió con menos tropiezos o una palabra salió de su lista de repaso.
 */
export function registrarMision(id, errores, pronuncio = false) {
    const previo = estado.misiones[id];
    const dia = hoy();
    const nuevas = [];
    const dar = (conducta) => nuevas.push({ conducta, estrellas: ESCALA[conducta], mision: id, dia, origen: 'app' });
    if (!previo)
        dar('completar');
    if (pronuncio && !yaTiene('pronunciar', id))
        dar('pronunciar');
    const mejoro = (previo !== undefined && errores < previo.mejorErrores) || salioDeRepasar;
    if (mejoro && !yaTiene('mejorar', id))
        dar('mejorar');
    salioDeRepasar = false;
    encolar({ mision: id, errores });
    guardar(conEstrellas({
        ...estado,
        dias: estado.dias?.includes(dia) ? estado.dias : [...(estado.dias ?? []), dia],
        misiones: {
            ...estado.misiones,
            [id]: {
                veces: (previo?.veces ?? 0) + 1,
                mejorErrores: Math.min(errores, previo?.mejorErrores ?? Infinity),
                autoeval: previo?.autoeval,
                mejoras: (previo?.mejoras ?? 0) + (mejoro ? 1 : 0),
            },
        },
    }, nuevas));
    return nuevas.map((e) => ({ clave: e.conducta, estrellas: e.estrellas }));
}
/**
 * Guarda cómo se sintió con una misión ya registrada. Autoevaluarse se reconoce una vez por
 * misión y por día, para que no se acumule repitiendo.
 */
export function fijarAutoevaluacion(id, autoeval) {
    const previo = estado.misiones[id];
    if (!previo)
        return null;
    const dia = hoy();
    const nueva = yaTiene('autoevaluar', id, dia) ? null : { conducta: 'autoevaluar', estrellas: ESCALA.autoevaluar, mision: id, dia, origen: 'app' };
    if (!nueva && previo.autoeval === autoeval)
        return null;
    // La carita viaja con la misión que acaba de entrar en la cola; si esa ya subió, va sola.
    const cola = leerCola();
    let pendiente = cola.length - 1;
    while (pendiente >= 0 && !(cola[pendiente].estudiante === activo && cola[pendiente].mision === id))
        pendiente--;
    if (pendiente >= 0)
        guardarCola(cola.map((e, i) => (i === pendiente ? { ...e, autoeval } : e)));
    else
        encolar({ mision: id, errores: previo.mejorErrores, autoeval });
    guardar(conEstrellas({ ...estado, misiones: { ...estado.misiones, [id]: { ...previo, autoeval } } }, nueva ? [nueva] : []));
    return nueva && { clave: nueva.conducta, estrellas: nueva.estrellas };
}
/**
 * Reconoce "pronunciar" en las misiones de voz ya completadas que aún no lo tienen (progreso
 * de antes de la opción B). Lo llama la app al cargar la cartilla; repetirlo no suma dos veces.
 */
let misionesDeVoz = [];
export function reconocerVoz(deVoz) {
    misionesDeVoz = deVoz;
    const nuevas = deVoz
        .filter((id) => estado.misiones[id] && !yaTiene('pronunciar', id))
        .map((id) => ({ conducta: 'pronunciar', estrellas: ESCALA.pronunciar, mision: id, origen: 'app' }));
    if (nuevas.length)
        guardar(conEstrellas(estado, nuevas));
}
// "Empezar de nuevo" se puede deshacer durante unos días: un niño que sepa leer puede llegar
// hasta el botón, y el avance de meses no debe perderse por un toque. La copia vive solo en
// este dispositivo y se borra sola al vencer.
const CLAVE_RESPALDO = 'pc_progreso_respaldo';
const DIAS_RESPALDO = 7;
function respaldoDe(perfil) {
    return perfil === INVITADO ? CLAVE_RESPALDO : `${CLAVE_RESPALDO}:${perfil}`;
}
function leerRespaldo(perfil = activo) {
    try {
        const crudo = localStorage.getItem(respaldoDe(perfil));
        if (!crudo)
            return null;
        const { fecha, progreso } = JSON.parse(crudo);
        if (Date.now() - fecha < DIAS_RESPALDO * 86400000)
            return progreso;
        localStorage.removeItem(respaldoDe(perfil));
    }
    catch {
        // Almacenamiento bloqueado o copia dañada: no hay nada que recuperar.
    }
    return null;
}
export const hayAvanceBorrado = () => leerRespaldo() !== null;
/** El invitado tiene un avance que se puede recuperar (lo borraron o se sumó a un niño con tarjeta). */
export const hayRespaldoInvitado = () => leerRespaldo(INVITADO) !== null;
/** Guarda una copia del progreso de un perfil por 7 días, antes de vaciarlo. */
function respaldar(perfil, p) {
    try {
        if (p.heroe || p.estrellas > 0 || Object.keys(p.misiones).length > 0)
            localStorage.setItem(respaldoDe(perfil), JSON.stringify({ fecha: Date.now(), progreso: p }));
    }
    catch {
        // Sin espacio no hay copia; se vacía igual.
    }
}
/** Devuelve el avance que se borró con "Empezar de nuevo". */
export function recuperarProgreso() {
    const copia = leerRespaldo();
    if (!copia)
        return;
    guardar({ ...VACIO, ...copia });
    try {
        localStorage.removeItem(respaldoDe(activo));
    }
    catch {
        // Nada que hacer.
    }
}
/** "Empezar de nuevo": solo para el invitado. Un niño con tarjeta se quita con `quitarPerfil`. */
export function reiniciarProgreso() {
    if (activo !== INVITADO)
        return;
    respaldar(INVITADO, estado);
    try {
        // Que no quede en el dispositivo la copia de antes de la opción B.
        localStorage.removeItem(CLAVE_V3);
    }
    catch {
        // Almacenamiento bloqueado: no hay nada que borrar.
    }
    guardar(VACIO);
}
// ---------------------------------------------------------------- Sumar avances
const porEn = (a, b) => [...a, ...b.filter((x) => !a.some((y) => y.en === x.en))];
const union = (a = [], b = []) => [...new Set([...a, ...b])];
/** Clave con que una estrella se reconoce una sola vez (las del docente, por su fila). */
function claveEstrella(e) {
    if (e.nube !== undefined && e.origen === 'docente')
        return `n${e.nube}`;
    if (e.conducta === 'anterior')
        return null;
    if (e.conducta === 'autoevaluar')
        return `${e.conducta}|${e.mision}|${e.dia ?? ''}`;
    return e.mision ? `${e.conducta}|${e.mision}` : null;
}
/** Suma al registro de `base` lo de `otro` que no tenga ya: las estrellas se vuelven a contar con las reglas de siempre. */
function unirRegistro(base, otro, mismaConducta = false) {
    const vistas = new Set(base.map((e) => claveEstrella(e)).filter(Boolean));
    // Con la nube, autoevaluarse cuenta una vez por misión (así lo guarda el servidor).
    const yaAutoevaluada = (e) => mismaConducta && e.conducta === 'autoevaluar' && base.some((b) => b.conducta === 'autoevaluar' && b.mision === e.mision);
    const nuevas = otro.filter((e) => {
        const k = claveEstrella(e);
        if (k && vistas.has(k))
            return false;
        if (yaAutoevaluada(e))
            return false;
        if (k)
            vistas.add(k);
        return true;
    });
    return [...base, ...nuevas];
}
function unirProgreso(cuenta, otro) {
    const misiones = { ...cuenta.misiones };
    for (const [id, r] of Object.entries(otro.misiones)) {
        const c = misiones[id];
        misiones[id] = c
            ? { veces: c.veces + r.veces, mejorErrores: Math.min(c.mejorErrores, r.mejorErrores), autoeval: c.autoeval ?? r.autoeval, mejoras: (c.mejoras ?? 0) + (r.mejoras ?? 0) }
            : r;
    }
    const registro = unirRegistro(cuenta.registro, otro.registro);
    return {
        ...cuenta,
        misiones,
        registro,
        estrellas: sumar(registro),
        vistas: union(cuenta.vistas, otro.vistas),
        heroe: cuenta.heroe ?? otro.heroe,
        estela: cuenta.estela ?? otro.estela,
        accesorios: cuenta.accesorios ?? otro.accesorios,
        accesoriosVistos: union(cuenta.accesoriosVistos, otro.accesoriosVistos),
        album: porEn(cuenta.album, otro.album),
        ayudados: union(cuenta.ayudados, otro.ayudados),
        repasar: porEn(cuenta.repasar, otro.repasar),
        superadas: union(cuenta.superadas, otro.superadas),
        dias: union(cuenta.dias, otro.dias).sort(),
    };
}
/**
 * "¿Este camino lo recorriste tú?" — Sí: el avance del invitado se suma al del niño (farol
 * encendido en cualquiera de los dos lados queda encendido; álbum y repaso se unen) y el
 * invitado queda vacío. Sus misiones entran en la cola para que la cuenta las cuente también.
 */
export function sumarInvitadoA(perfil, misionesDeLaCartilla) {
    if (perfil === INVITADO)
        return;
    const invitado = progresoDe(INVITADO);
    escribir(perfil, unirProgreso(progresoDe(perfil), invitado));
    // Solo suben las misiones de la cartilla cargada (la del niño): las de otra materia que jugó el
    // invitado la base las rechazaría y se perderían en la cola. En el aparato quedan igual.
    for (const [mision, r] of Object.entries(invitado.misiones))
        if (!misionesDeLaCartilla || misionesDeLaCartilla.has(mision))
            encolar({ mision, errores: r.mejorErrores, ...(r.autoeval ? { autoeval: r.autoeval } : {}) }, perfil);
    // Con respaldo de 7 días: la familia puede deshacerlo (se ve en "Sin tarjeta").
    respaldar(INVITADO, invitado);
    escribir(INVITADO, VACIO);
}
/** Suma lo de la cuenta al progreso del aparato. Nunca quita nada de lo que ya había aquí. */
export function mezclarNube(perfil, nube) {
    const base = progresoDe(perfil);
    const misiones = { ...base.misiones };
    for (const m of nube.misiones) {
        const c = misiones[m.mision_id];
        // Lo jugado aquí ya subió y está contado allá: se toma el mayor, no la suma.
        misiones[m.mision_id] = c
            ? { ...c, veces: Math.max(c.veces, m.veces), mejorErrores: Math.min(c.mejorErrores, m.mejor_errores), autoeval: c.autoeval ?? m.autoeval ?? undefined }
            : { veces: m.veces, mejorErrores: m.mejor_errores, ...(m.autoeval ? { autoeval: m.autoeval } : {}) };
    }
    const deLaNube = nube.estrellas.map((e) => ({
        conducta: e.motivo,
        estrellas: e.cantidad,
        ...(e.mision_id ? { mision: e.mision_id } : {}),
        dia: e.creado.slice(0, 10),
        origen: e.otorgada_por || e.motivo === 'participar' || e.motivo === 'colaborar' ? 'docente' : 'app',
        nube: e.id,
    }));
    const registro = unirRegistro(base.registro, deLaNube, true);
    const dias = union(base.dias, deLaNube.filter((e) => e.origen === 'app' && e.dia).map((e) => e.dia)).sort();
    escribir(perfil, { ...base, misiones, registro, estrellas: sumar(registro), dias });
}
