import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Tablero del docente (/docente/grupos/:g/avance): cómo va su grupo en los juegos. Lo ve solo el
// docente del grupo (la base lo decide con puedo_ver_estudiante). Sin rankings: la tabla va en
// orden alfabético y "A quién apoyar" invita a acompañar, no a señalar.
import { descargarTablero } from './excel';
import { Boton, Encabezado, Panel, Vacio } from '../base';
import { Cargado, useCarga, useTitulo } from '../comun';
import { leer } from '../cuenta';
import { cargarSala } from '../../sala/Sala';
import { CALCOMANIAS } from '../../Calcomania';
import { cartillaDeGrupo, hoyCo } from '../docente';
import { fechaCorta } from '../docenteComun';
import { Alertas, Barras, Cifra, Cifras, Columnas } from './graficos';
import { diaMes, diasEntre, porciento, restarDias, useEnVivo } from './vivo';
const SEMANAS = 8;
/** Errores desde los que una misión "costó" (la mejor vez). */
const COSTO = 3;
async function leerAvance(cartilla, ninos) {
    const ids = ninos.map((n) => n.id).join(',');
    const desde = restarDias(hoyCo(), SEMANAS * 7 - 1);
    const c = encodeURIComponent(cartilla);
    const [progreso, estrellas, dias, sala] = await Promise.all([
        leer('progreso_misiones', `select=estudiante_id,mision_id,veces,mejor_errores,autoeval&cartilla_id=eq.${c}&estudiante_id=in.(${ids})`),
        leer('estrellas', `select=estudiante_id,motivo,cantidad&cartilla_id=eq.${c}&estudiante_id=in.(${ids})`),
        leer('dias_practica', `select=estudiante_id,fecha&fecha=gte.${desde}&estudiante_id=in.(${ids})`),
        cargarSala()
            .then((cs) => cs.find((x) => x.id === cartilla) ?? null)
            .catch(() => null),
    ]);
    return { progreso, estrellas, dias, sala };
}
export function AvanceGrupo({ grupo, ninos }) {
    useTitulo(`Avance de ${grupo.nombre}`);
    const cartilla = cartillaDeGrupo(grupo);
    const carga = useCarga(() => (ninos.length ? leerAvance(cartilla, ninos) : Promise.resolve(null)), `avance-${grupo.id}`);
    const hora = useEnVivo(carga.recargar, Boolean(carga.datos));
    const volver = { ruta: `/docente/grupos/${encodeURIComponent(grupo.id)}`, etiqueta: `Grupo ${grupo.nombre}` };
    return (_jsxs("div", { className: "tablero", children: [_jsxs("div", { className: "cabeza-pagina", children: [_jsx(Encabezado, { titulo: `Avance de ${grupo.nombre}`, meta: `En los juegos de la cartilla · se actualiza solo · ${hora}`, volver: volver }), _jsxs("div", { className: "no-imprimir", children: [_jsx(Boton, { icono: "descargar", onClick: () => descargarTablero(`Avance ${grupo.nombre}`), children: "Descargar en Excel" }), _jsx(Boton, { icono: "imprimir", onClick: () => window.print(), children: "Imprimir" }), _jsx(Boton, { icono: "imprimir", ruta: `/docente/grupos/${encodeURIComponent(grupo.id)}/informe`, children: "Informe de periodo" })] })] }), _jsx(Cargado, { carga: carga, children: (l) => !l ? (_jsx(Panel, { children: _jsx(Vacio, { titulo: "Todav\u00EDa no hay ni\u00F1os en el grupo", texto: "Agregue los apodos y entregue las tarjetas, y cuando jueguen con su cuenta, aqu\u00ED ver\u00E1 su avance." }) })) : (_jsx(Tablero, { l: l, ninos: ninos })) })] }));
}
function Tablero({ l, ninos }) {
    const hoy = hoyCo();
    const conCuenta = ninos.filter((n) => n.autorizacion);
    const N = conCuenta.length;
    const deNino = (filas, id) => filas.filter((f) => f.estudiante_id === id);
    // Participación
    const semana = new Set(l.dias.filter((d) => diasEntre(d.fecha, hoy) < 7).map((d) => d.estudiante_id));
    const diasSemana = l.dias.filter((d) => diasEntre(d.fecha, hoy) < 7).length;
    const columnas = Array.from({ length: SEMANAS }, (_, i) => {
        const k = SEMANAS - 1 - i; // semanas atrás
        const inicio = restarDias(hoy, k * 7 + 6);
        const n = new Set(l.dias.filter((d) => Math.floor(diasEntre(d.fecha, hoy) / 7) === k).map((d) => d.estudiante_id)).size;
        return { etiqueta: k === 0 ? 'Esta' : diaMes(inicio), nombre: k === 0 ? 'Esta semana' : `Semana del ${diaMes(inicio)}`, valor: n, texto: String(n) };
    });
    // Avance por tema (en el orden de la cartilla)
    const juegos = (l.sala?.juegos ?? []).filter((j) => !j.repaso);
    const temas = new Map();
    for (const j of juegos) {
        const t = j.tema || j.titulo;
        temas.set(t, [...(temas.get(t) ?? []), j.id]);
    }
    const porTema = [];
    let sinEmpezar = 0;
    for (const [tema, misiones] of temas) {
        let fluido = 0;
        let costo = 0;
        for (const n of conCuenta) {
            const hechas = l.progreso.filter((p) => p.estudiante_id === n.id && misiones.includes(p.mision_id));
            if (!hechas.length)
                continue;
            if (Math.min(...hechas.map((p) => p.mejor_errores)) <= 1)
                fluido++;
            else
                costo++;
        }
        if (fluido + costo === 0)
            sinEmpezar++;
        else
            porTema.push({ etiqueta: tema, nombre: tema, valor: fluido, resto: costo, texto: `${fluido + costo} de ${N}` });
    }
    // Conductas, caritas y mejora
    const motivos = Object.keys(CALCOMANIAS);
    const conductas = motivos.map((m) => {
        const v = l.estrellas.filter((e) => e.motivo === m).reduce((a, e) => a + e.cantidad, 0);
        return { etiqueta: CALCOMANIAS[m].nombre, nombre: CALCOMANIAS[m].nombre, valor: v };
    });
    const caritas = [
        [3, '😄 Muy bien'],
        [2, '🙂 Bien'],
        [1, '🤔 Me costó'],
    ].map(([v, e]) => ({ etiqueta: e, nombre: e, valor: l.progreso.filter((p) => p.autoeval === v).length }));
    const totalCaritas = caritas.reduce((a, d) => a + d.valor, 0);
    const repetidas = l.progreso.filter((p) => p.veces > 1).length;
    const totalCalcos = l.estrellas.reduce((a, e) => a + e.cantidad, 0);
    // Por niño (alfabético, como llega)
    const filas = conCuenta.map((n) => {
        const dias = deNino(l.dias, n.id).map((d) => d.fecha).sort();
        const prog = deNino(l.progreso, n.id);
        return {
            n,
            dias: dias.length,
            ultima: dias[dias.length - 1],
            misiones: prog.length,
            costaron: prog.filter((p) => p.mejor_errores >= COSTO).length,
            calcos: deNino(l.estrellas, n.id).reduce((a, e) => a + e.cantidad, 0),
        };
    });
    const apoyar = filas
        .filter((f) => !f.ultima || diasEntre(f.ultima, hoy) >= 7 || f.costaron >= 2)
        .map((f) => {
        const motivos = [];
        if (!f.ultima)
            motivos.push('aún no ha jugado con su cuenta');
        else if (diasEntre(f.ultima, hoy) >= 7)
            motivos.push(`no practica desde el ${fechaCorta(f.ultima)}`);
        if (f.costaron >= 2)
            motivos.push(`${f.costaron} misiones le costaron; vale repasarlas con él o ella en clase`);
        return { titulo: f.n.apodo, detalle: motivos.join(' · ') };
    });
    return (_jsxs(_Fragment, { children: [_jsxs(Cifras, { children: [_jsx(Cifra, { valor: String(semana.size), de: `de ${N}`, etiqueta: "Practicaron esta semana", nota: N < ninos.length ? `${ninos.length - N} sin autorización no se cuentan` : undefined }), _jsx(Cifra, { valor: semana.size ? (diasSemana / semana.size).toLocaleString('es-CO', { maximumFractionDigits: 1 }) : '0', etiqueta: "D\u00EDas de pr\u00E1ctica por ni\u00F1o activo", nota: "\u00DAltimos 7 d\u00EDas" }), _jsx(Cifra, { valor: String(l.progreso.length), etiqueta: "Misiones completadas", nota: N && juegos.length ? `Promedio ${porciento(l.progreso.length, N * juegos.length)} de las ${juegos.length} misiones` : undefined }), _jsx(Cifra, { valor: String(repetidas), etiqueta: "Misiones repetidas para mejorar" }), _jsx(Cifra, { valor: String(totalCalcos), etiqueta: "Calcoman\u00EDas" })] }), _jsx(Panel, { titulo: "A qui\u00E9n apoyar", fin: _jsx("span", { className: "meta", children: "Solo lo ve usted" }), children: _jsx(Alertas, { items: apoyar, vacio: "Todos practicaron esta semana y ninguna misi\u00F3n les est\u00E1 costando de m\u00E1s." }) }), _jsx(Panel, { titulo: "Ni\u00F1os que practicaron cada semana", fin: _jsxs("span", { className: "meta", children: ["\u00DAltimas ", SEMANAS, " semanas"] }), children: _jsx(Columnas, { datos: columnas, nombre: "Ni\u00F1os que practicaron cada semana" }) }), _jsxs(Panel, { titulo: "Avance por tema", fin: _jsx("span", { className: "meta", children: "Ni\u00F1os que completaron al menos una misi\u00F3n" }), children: [porTema.length ? (_jsx(Barras, { datos: porTema, maximo: N, leyenda: ['Con 0 o 1 error', 'Les costó más'] })) : (_jsx("p", { className: "meta", children: "Todav\u00EDa nadie completa una misi\u00F3n de esta cartilla." })), sinEmpezar > 0 && porTema.length > 0 && _jsxs("p", { className: "t-nota", children: [sinEmpezar === 1 ? 'Un tema aún sin empezar' : `${sinEmpezar} temas aún sin empezar`, "."] })] }), _jsxs("div", { className: "tablero__par", children: [_jsx(Panel, { titulo: "Conductas reconocidas", fin: _jsx("span", { className: "meta", children: "Calcoman\u00EDas" }), children: _jsx(Barras, { datos: conductas }) }), _jsx(Panel, { titulo: "C\u00F3mo se sintieron", fin: _jsx("span", { className: "meta", children: "Caritas al cerrar la misi\u00F3n" }), children: totalCaritas ? _jsx(Barras, { datos: caritas, maximo: totalCaritas }) : _jsx("p", { className: "meta", children: "A\u00FAn no hay caritas." }) })] }), _jsx(Panel, { titulo: "Cada ni\u00F1o", fin: _jsx("span", { className: "meta", children: "En orden alfab\u00E9tico" }), children: filas.length === 0 ? (_jsx("p", { className: "meta", children: "Ning\u00FAn ni\u00F1o tiene la autorizaci\u00F3n marcada todav\u00EDa." })) : (_jsx("div", { className: "t-tabla-caja", children: _jsxs("table", { className: "t-tabla", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { scope: "col", children: "Ni\u00F1o" }), _jsxs("th", { scope: "col", children: ["D\u00EDas (", SEMANAS, " sem.)"] }), _jsx("th", { scope: "col", children: "Misiones" }), _jsx("th", { scope: "col", children: "Calcoman\u00EDas" }), _jsx("th", { scope: "col", children: "\u00DAltima vez" })] }) }), _jsx("tbody", { children: filas.map((f) => (_jsxs("tr", { children: [_jsx("th", { scope: "row", children: f.n.apodo }), _jsx("td", { children: f.dias }), _jsx("td", { children: f.misiones }), _jsx("td", { children: f.calcos }), _jsx("td", { children: f.ultima ? fechaCorta(f.ultima) : '—' })] }, f.n.id))) })] }) })) }), _jsx("p", { className: "t-nota", children: "Cuenta lo que los ni\u00F1os juegan con su tarjeta, en casa o en el colegio, y complementa la nota institucional, pues no sirve para calificar ni para comparar ni\u00F1os." })] }));
}
