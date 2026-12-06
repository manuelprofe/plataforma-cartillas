import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Informe de periodo (/docente/grupos/:g/informe), ficha docs/fichas/informe-periodo.md. Dos
// partes para imprimir: el informe del grupo (sin nombres, para la comisión de evaluación) y una
// hoja por niño (media carta, solo lo suyo, para la familia). Sin migración: lee lo que ya existe.
import { useEffect, useMemo, useState } from 'react';
import { Boton, Encabezado, Panel, Vacio } from '../base';
import { Cargado, useCarga, useTitulo } from '../comun';
import { leer } from '../cuenta';
import { cargarSala } from '../../sala/Sala';
import { Calcomania, CALCOMANIAS } from '../../Calcomania';
import { cartillaDeGrupo, hoyCo, identidadColegio } from '../docente';
import { cargarPlan } from '../planGrupo';
import { cargarPensum } from '../../pensum/datos';
import { cargarIndice } from '../../materiales/datos';
import { temaDe } from '../calendario/datos';
import { useMisPlanes } from '../../armador/armar';
import { tituloPlan } from '../entregas';
import { Barras, Cifra, Cifras } from './graficos';
import { porciento } from './vivo';
import '../calendario/calendario.css';
import './informe.css';
const LLAVE_PERIODOS = 'cuaderno.periodos';
/** Se borra al cerrar sesión (src/adultos/docente.ts). */
const LLAVE_OBS = 'cuaderno.observaciones';
/** Calendario A habitual en Colombia; el docente corrige las fechas y quedan guardadas. */
function periodosPorDefecto(a) {
    return {
        '1': { desde: `${a}-02-01`, hasta: `${a}-04-15` },
        '2': { desde: `${a}-04-16`, hasta: `${a}-06-20` },
        '3': { desde: `${a}-07-06`, hasta: `${a}-09-15` },
        '4': { desde: `${a}-09-16`, hasta: `${a}-11-30` },
    };
}
const leerJson = (llave, otro) => {
    try {
        return { ...otro, ...JSON.parse(localStorage.getItem(llave) ?? '{}') };
    }
    catch {
        return otro;
    }
};
const guardarJson = (llave, v) => {
    try {
        localStorage.setItem(llave, JSON.stringify(v));
    }
    catch {
        /* sin almacenamiento: vale para esta visita */
    }
};
const fechaCorta = (iso) => new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
const COSTO = 3;
async function leerInforme(grupo, ninos, p) {
    const cartilla = cartillaDeGrupo(grupo);
    const c = encodeURIComponent(cartilla);
    const ids = ninos.map((n) => n.id).join(',');
    const rango = (campo) => `${campo}=gte.${p.desde}&${campo}=lte.${p.hasta}`;
    // estrellas.creado lleva hora: "hasta el 15" debe incluir todo el 15 (hora de Colombia).
    const rangoHora = (campo) => `${campo}=gte.${p.desde}T00:00:00-05:00&${campo}=lt.${encodeURIComponent(new Date(Date.parse(`${p.hasta}T00:00:00-05:00`) + 864e5).toISOString())}`;
    const [progreso, estrellas, dias, sala, plan, pensum, indice, identidad] = await Promise.all([
        // Sin filtro de fecha: `actualizado` salta a la última repetición (hallazgo 5b). El periodo de
        // cada misión lo dice su estrella de "completar", que se da una sola vez, la primera.
        ids ? leer('progreso_misiones', `select=estudiante_id,mision_id,mejor_errores,autoeval,actualizado&cartilla_id=eq.${c}&estudiante_id=in.(${ids})`) : [],
        ids ? leer('estrellas', `select=estudiante_id,motivo,cantidad,mision_id&cartilla_id=eq.${c}&estudiante_id=in.(${ids})&${rangoHora('creado')}`) : [],
        ids ? leer('dias_practica', `select=estudiante_id,fecha&estudiante_id=in.(${ids})&${rango('fecha')}`) : [],
        cargarSala().then((cs) => cs.find((x) => x.id === cartilla) ?? null).catch(() => null),
        cargarPlan(grupo.id, cartilla).catch(() => []),
        cargarPensum(cartilla).catch(() => null),
        cargarIndice().catch(() => null),
        identidadColegio(grupo.colegio_id).catch(() => null),
    ]);
    const primeraVez = new Set(estrellas.filter((e) => e.motivo === 'completar' && e.mision_id).map((e) => `${e.estudiante_id}|${e.mision_id}`));
    const delPeriodo = progreso.filter((x) => primeraVez.has(`${x.estudiante_id}|${x.mision_id}`));
    return { progreso: delPeriodo, estrellas, dias, sala, plan, pensum, indice, identidad };
}
export function InformePeriodo({ grupo, ninos, docente }) {
    useTitulo(`Informe de ${grupo.nombre}`);
    const hoy = hoyCo();
    const ano = Number(hoy.slice(0, 4));
    const [periodos, setPeriodos] = useState(() => leerJson(LLAVE_PERIODOS, periodosPorDefecto(ano)));
    const [numero, setNumero] = useState(() => Object.entries(periodos).find(([, p]) => p.desde <= hoy && hoy <= p.hasta)?.[0] ?? '4');
    const p = periodos[numero];
    const [modo, setModo] = useState('grupo');
    const conCuenta = ninos.filter((n) => n.autorizacion);
    const carga = useCarga(() => leerInforme(grupo, conCuenta, p), `informe-${grupo.id}-${p.desde}-${p.hasta}`);
    const cambiar = (campo, v) => {
        if (!v)
            return;
        const nuevos = { ...periodos, [numero]: { ...p, [campo]: v } };
        setPeriodos(nuevos);
        guardarJson(LLAVE_PERIODOS, nuevos);
    };
    const imprimir = (m) => {
        setModo(m);
        window.setTimeout(() => window.print(), 50);
    };
    const volver = { ruta: `/docente/grupos/${encodeURIComponent(grupo.id)}`, etiqueta: `Grupo ${grupo.nombre}` };
    return (_jsxs("div", { className: `informe informe--${modo}`, children: [_jsxs("div", { className: "no-imprimir informe__controles", children: [_jsx(Encabezado, { titulo: "Informe de periodo", meta: `Grupo ${grupo.nombre} · para la comisión de evaluación y la reunión de padres`, volver: volver }), _jsxs(Panel, { titulo: "Periodo", children: [_jsxs("div", { className: "informe__periodo", children: [_jsx("div", { className: "informe__numeros", role: "group", "aria-label": "Periodo", children: ['1', '2', '3', '4'].map((n) => (_jsxs("button", { type: "button", className: "mes-chip", "aria-pressed": numero === n, onClick: () => setNumero(n), children: ["Periodo ", n] }, n))) }), _jsxs("div", { className: "campo", children: [_jsx("label", { htmlFor: "inf-desde", children: "Desde" }), _jsx("input", { id: "inf-desde", type: "date", value: p.desde, onChange: (e) => cambiar('desde', e.target.value) })] }), _jsxs("div", { className: "campo", children: [_jsx("label", { htmlFor: "inf-hasta", children: "Hasta" }), _jsx("input", { id: "inf-hasta", type: "date", value: p.hasta, min: p.desde, onChange: (e) => cambiar('hasta', e.target.value) })] })] }), _jsxs("div", { className: "acciones", children: [_jsx(Boton, { variante: "primario", icono: "imprimir", onClick: () => imprimir('grupo'), children: "Imprimir el grupo" }), _jsx(Boton, { icono: "imprimir", disabled: !conCuenta.length, onClick: () => imprimir('ninos'), children: "Imprimir hojas de los ni\u00F1os" })] }), _jsx("p", { className: "meta", children: "Sale en hoja carta; para PDF elija \"Guardar como PDF\" al imprimir. Las observaciones se guardan solo en este aparato y se borran al cerrar sesi\u00F3n." })] })] }), _jsx(Cargado, { carga: carga, children: (l) => !conCuenta.length ? (_jsx(Panel, { children: _jsx(Vacio, { titulo: "Ning\u00FAn ni\u00F1o tiene la autorizaci\u00F3n marcada", texto: "El informe cuenta lo que los ni\u00F1os juegan con su tarjeta, as\u00ED que marque las autorizaciones en el grupo." }) })) : (_jsx(Contenido, { l: l, grupo: grupo, ninos: conCuenta, numero: numero, p: p, docente: docente })) })] }));
}
function temasDeSala(sala) {
    const m = new Map();
    for (const j of sala?.juegos ?? []) {
        if (j.repaso)
            continue;
        const t = j.tema || j.titulo;
        if (!m.has(t))
            m.set(t, { nombre: t, juegos: [] });
        m.get(t).juegos.push({ id: j.id, titulo: j.titulo });
    }
    return [...m.values()];
}
function Contenido({ l, grupo, ninos, numero, p, docente }) {
    const llaveObs = `${grupo.id}|${p.desde}`;
    const [obs, setObs] = useState(() => leerJson(LLAVE_OBS, {})[llaveObs] ?? {});
    useEffect(() => {
        const todas = leerJson(LLAVE_OBS, {});
        guardarJson(LLAVE_OBS, { ...todas, [llaveObs]: obs });
    }, [obs, llaveObs]);
    const escribir = (k, v) => setObs((o) => ({ ...o, [k]: v }));
    const temas = useMemo(() => temasDeSala(l.sala), [l.sala]);
    const N = ninos.length;
    const activos = new Set(l.dias.map((d) => d.estudiante_id));
    const plantilla = useMemo(() => ({ g: grupo, cartilla: cartillaDeGrupo(grupo), color: '', plan: l.plan, pensum: l.pensum }), [grupo, l]);
    const dados = l.plan
        .filter((f) => [f.clase1, f.clase2].some((d) => d && d >= p.desde && d <= p.hasta))
        .map((f) => ({ ...temaDe(plantilla, l.indice, f.tema_id), estado: f.estado }));
    const misPlanes = useMisPlanes().filter((x) => x.fecha && x.fecha >= p.desde && x.fecha <= p.hasta && x.cartilla === cartillaDeGrupo(grupo));
    const porTema = temas.flatMap((t) => {
        const ids = t.juegos.map((j) => j.id);
        let fluido = 0;
        let costo = 0;
        for (const n of ninos) {
            const hechas = l.progreso.filter((x) => x.estudiante_id === n.id && ids.includes(x.mision_id));
            if (!hechas.length)
                continue;
            if (Math.min(...hechas.map((x) => x.mejor_errores)) <= 1)
                fluido++;
            else
                costo++;
        }
        return fluido + costo ? [{ etiqueta: t.nombre, nombre: t.nombre, valor: fluido, resto: costo, texto: `${fluido + costo} de ${N}` }] : [];
    });
    const motivos = Object.keys(CALCOMANIAS);
    const conductas = motivos.map((m) => ({ etiqueta: CALCOMANIAS[m].nombre, nombre: CALCOMANIAS[m].nombre, valor: l.estrellas.filter((e) => e.motivo === m).reduce((a, e) => a + e.cantidad, 0) }));
    const caritas = [3, 2, 1].map((v) => l.progreso.filter((x) => x.autoeval === v).length);
    const refuerzo = ninos.filter((n) => !activos.has(n.id) || l.progreso.filter((x) => x.estudiante_id === n.id && x.mejor_errores >= COSTO).length >= 2).length;
    const materia = [l.pensum?.materia, l.pensum?.gradoNombre].filter(Boolean).join(' · ');
    const membrete = (titulo) => (_jsxs("div", { className: "informe__membrete", style: { ['--c1']: l.identidad?.color_1 ?? '#1f3866', ['--c2']: l.identidad?.color_2 ?? '#c94a6d' }, children: [l.identidad?.escudo ? _jsx("img", { src: l.identidad.escudo, alt: "" }) : _jsx("span", { className: "informe__escudo-hueco", "aria-hidden": "true" }), _jsxs("div", { children: [_jsx("p", { className: "informe__colegio", children: l.identidad?.nombre ?? 'Institución educativa' }), _jsx("p", { className: "informe__titulo", children: titulo })] })] }));
    return (_jsxs(_Fragment, { children: [_jsxs("section", { className: "informe-grupo hoja-informe", "aria-label": "Informe del grupo", children: [membrete(`Informe del periodo ${numero}`), _jsxs("p", { className: "informe__datos", children: [_jsxs("span", { children: [_jsx("b", { children: "Grupo:" }), " ", grupo.nombre] }), materia && _jsxs("span", { children: [_jsx("b", { children: "\u00C1rea:" }), " ", materia] }), docente && _jsxs("span", { children: [_jsx("b", { children: "Docente:" }), " ", docente] }), _jsxs("span", { children: [_jsx("b", { children: "Periodo:" }), " ", numero, " (", fechaCorta(p.desde), " a ", fechaCorta(p.hasta), ")"] })] }), _jsxs(Cifras, { children: [_jsx(Cifra, { valor: String(activos.size), de: `de ${N}`, etiqueta: "Practicaron en el periodo", nota: porciento(activos.size, N) }), _jsx(Cifra, { valor: activos.size ? (l.dias.length / activos.size).toLocaleString('es-CO', { maximumFractionDigits: 1 }) : '0', etiqueta: "D\u00EDas de pr\u00E1ctica por ni\u00F1o activo" }), _jsx(Cifra, { valor: String(l.progreso.length), etiqueta: "Misiones completadas" }), _jsx(Cifra, { valor: String(refuerzo), etiqueta: "Necesitan refuerzo", nota: "Sin nombres en este informe" })] }), _jsxs("div", { className: "informe__dos", children: [_jsxs("div", { children: [_jsx("h3", { children: "Temas dados en clase" }), dados.length + misPlanes.length ? (_jsxs("ul", { className: "informe__lista", children: [dados.map((t, i) => _jsxs("li", { children: [t.nombre, t.estado === 'hecho' ? ' ✓' : ''] }, i)), misPlanes.map((x) => _jsx("li", { children: tituloPlan(x) }, x.id))] })) : (_jsx("p", { className: "meta", children: "Sin temas con fecha en este periodo (se ponen en Mi mes)." }))] }), _jsxs("div", { children: [_jsx("h3", { children: "C\u00F3mo se sintieron" }), _jsxs("p", { className: "informe__caritas", children: ["\uD83D\uDE04 ", caritas[0], " \u00B7 \uD83D\uDE42 ", caritas[1], " \u00B7 \uD83E\uDD14 ", caritas[2]] }), _jsx("h3", { children: "Conductas reconocidas" }), _jsx(Barras, { datos: conductas })] })] }), _jsx("h3", { children: "Avance por tema" }), porTema.length ? _jsx(Barras, { datos: porTema, maximo: N, leyenda: ['Con 0 o 1 error', 'Les costó más'] }) : _jsx("p", { className: "meta", children: "Sin misiones completadas en este periodo." }), _jsxs("div", { className: "campo informe__obs", children: [_jsx("label", { htmlFor: "obs-grupo", children: "Observaci\u00F3n del docente" }), _jsx("textarea", { id: "obs-grupo", rows: 3, value: obs.grupo ?? '', onChange: (e) => escribir('grupo', e.target.value) }), _jsx("p", { className: "informe__obs-impresa", children: obs.grupo })] }), _jsx("p", { className: "informe__pie", children: "Datos de El Cuaderno de Goma: cuenta lo que los ni\u00F1os juegan con su tarjeta y complementa la evaluaci\u00F3n institucional, pero no es una nota." })] }), _jsxs("section", { className: "hojas-ninos", "aria-label": "Hojas de los ni\u00F1os", children: [_jsx("h2", { className: "no-imprimir", children: "Hojas para las familias" }), ninos.map((n) => {
                        const prog = l.progreso.filter((x) => x.estudiante_id === n.id);
                        const dias = l.dias.filter((d) => d.estudiante_id === n.id).length;
                        const suyas = motivos.map((m) => ({ m, c: l.estrellas.filter((e) => e.estudiante_id === n.id && e.motivo === m).reduce((a, e) => a + e.cantidad, 0) })).filter((x) => x.c > 0);
                        const bien = [];
                        const practicar = [];
                        for (const t of temas) {
                            const hechas = prog.filter((x) => t.juegos.some((j) => j.id === x.mision_id));
                            if (!hechas.length)
                                continue;
                            const peor = hechas.find((x) => x.mejor_errores >= COSTO);
                            if (Math.min(...hechas.map((x) => x.mejor_errores)) <= 1 && !peor)
                                bien.push(t.nombre);
                            if (peor)
                                practicar.push(`${t.nombre} (juego "${t.juegos.find((j) => j.id === peor.mision_id)?.titulo}")`);
                        }
                        return (_jsxs("article", { className: "hoja-nino", children: [membrete(`Periodo ${numero} · ${grupo.nombre}`), _jsx("h3", { className: "hoja-nino__nombre", children: n.apodo }), _jsxs("p", { children: ["Practic\u00F3 ", _jsx("b", { children: dias }), " ", dias === 1 ? 'día' : 'días', " y complet\u00F3 ", _jsx("b", { children: prog.length }), " ", prog.length === 1 ? 'misión' : 'misiones', " entre el ", fechaCorta(p.desde), " y el ", fechaCorta(p.hasta), "."] }), suyas.length > 0 && (_jsx("div", { className: "hoja-nino__calcos", children: suyas.map(({ m, c }) => (_jsxs("span", { title: CALCOMANIAS[m].nombre, children: [_jsx(Calcomania, { tipo: m, alto: 28, className: "hoja-nino__calco" }), " ", CALCOMANIAS[m].nombre, " \u00D7 ", c] }, m))) })), _jsxs("p", { children: [_jsx("b", { children: "Avanza bien en:" }), " ", bien.length ? bien.join(', ') : 'sigue explorando los temas del periodo', "."] }), _jsxs("p", { children: [_jsx("b", { children: "Para seguir practicando en casa:" }), " ", practicar.length ? practicar.join(', ') : dias ? 'repetir sus juegos favoritos para afianzar' : 'entrar con su tarjeta y jugar una misión al día', "."] }), _jsxs("div", { className: "campo informe__obs", children: [_jsxs("label", { htmlFor: `obs-${n.id}`, children: ["Observaci\u00F3n para ", n.apodo] }), _jsx("textarea", { id: `obs-${n.id}`, rows: 2, value: obs[n.id] ?? '', onChange: (e) => escribir(n.id, e.target.value) }), _jsx("p", { className: "informe__obs-impresa", children: obs[n.id] })] }), _jsx("p", { className: "hoja-nino__firma", children: "Firma del acudiente: ______________________________" })] }, n.id));
                    })] })] }));
}
