import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Tablero del coordinador o rector: ejecución de los docentes (plan y planeaciones entregadas) y
// avance de los estudiantes por grado. Nunca muestra niños: solo las cifras sumadas por grupo de
// `cifras_grupos`, que no da cifras de grupos con menos de 5 niños autorizados.
import { Enlace, Panel } from '../base';
import { Alertas, Barras, Cifra as CifraGrande, Cifras } from './graficos';
import { porciento } from './vivo';
const sumar = (o) => Object.values(o ?? {}).reduce((a, b) => a + Number(b || 0), 0);
const fmt = (n) => n.toLocaleString('es-CO');
export const etiquetaGrado = (g) => (g === 'Preescolar' ? g : /^\d/.test(g) ? `Grado ${g}` : g || 'Sin grado');
/** Totales de un conjunto de grupos (solo los que tienen cifras suman niños). */
export function totales(grupos) {
    const con = grupos.filter((g) => g.con_cifras);
    const planes = grupos.flatMap((g) => Object.values(g.plan ?? {}));
    return {
        grupos: grupos.length,
        conCifras: con.length,
        conCuenta: con.reduce((a, g) => a + (g.autorizaciones ?? 0), 0),
        semana: con.reduce((a, g) => a + (g.practicaron_semana ?? 0), 0),
        mes: con.reduce((a, g) => a + (g.practicaron_mes ?? 0), 0),
        misiones: con.reduce((a, g) => a + sumar(g.misiones), 0),
        calcomanias: con.reduce((a, g) => a + sumar(g.estrellas), 0),
        temasHechos: planes.filter((p) => p.estado === 'hecho').length,
        temasEnCurso: planes.filter((p) => p.estado === 'en-curso').length,
    };
}
export function ResumenColegio({ grupos, entregas, orden }) {
    const t = totales(grupos);
    const porRevisar = entregas?.filter((e) => e.estado === 'por-revisar').length ?? 0;
    const grados = [...new Set(grupos.map((g) => g.grado))].sort(orden);
    const participacion = grados.flatMap((grado) => {
        const tg = totales(grupos.filter((g) => g.grado === grado));
        if (!tg.conCuenta)
            return [];
        const nombre = etiquetaGrado(grado);
        return [{ etiqueta: nombre, nombre, valor: Math.round((tg.semana / tg.conCuenta) * 100), texto: porciento(tg.semana, tg.conCuenta) }];
    });
    const docentes = [...new Set(grupos.map((g) => g.docente))].sort((a, b) => a.localeCompare(b, 'es'));
    const ejecucion = docentes.map((d) => {
        const tg = totales(grupos.filter((g) => g.docente === d));
        return { etiqueta: d, nombre: d, valor: tg.temasHechos, resto: tg.temasEnCurso, texto: `${tg.temasHechos} + ${tg.temasEnCurso}` };
    });
    const nombresEntrega = entregas ? [...new Set([...docentes, ...entregas.map((e) => e.docente_nombre)])].sort((a, b) => a.localeCompare(b, 'es')) : [];
    const planeaciones = nombresEntrega.map((d) => {
        const suyas = entregas.filter((e) => e.docente_nombre === d);
        const revisadas = suyas.filter((e) => e.estado === 'revisada').length;
        return { etiqueta: d, nombre: d, valor: revisadas, resto: suyas.length - revisadas, texto: String(suyas.length) };
    });
    const alertas = [
        ...grupos.filter((g) => g.con_cifras && !g.practicaron_semana).map((g) => ({ titulo: `${g.nombre}: nadie practicó esta semana`, detalle: `Docente: ${g.docente}` })),
        ...grupos.filter((g) => !g.con_cifras).map((g) => ({ titulo: `${g.nombre}: faltan autorizaciones`, detalle: `Tiene menos de 5 niños con autorización y, sin ellas, no se ven cifras. Docente: ${g.docente}` })),
        ...grupos.filter((g) => !Object.keys(g.plan ?? {}).length).map((g) => ({ titulo: `${g.nombre}: sin temas en el plan`, detalle: `Docente: ${g.docente}` })),
        ...(porRevisar ? [{ titulo: _jsx(Enlace, { ruta: "/colegio/planeaciones", className: "enlace", children: porRevisar === 1 ? '1 planeación por revisar' : `${porRevisar} planeaciones por revisar` }) }] : []),
    ];
    return (_jsxs(_Fragment, { children: [_jsxs(Cifras, { children: [_jsx(CifraGrande, { valor: fmt(t.semana), de: `de ${fmt(t.conCuenta)}`, etiqueta: "Ni\u00F1os activos esta semana", nota: t.conCuenta ? porciento(t.semana, t.conCuenta) : undefined }), _jsx(CifraGrande, { valor: fmt(t.mes), etiqueta: "Activos en el \u00FAltimo mes" }), _jsx(CifraGrande, { valor: fmt(t.misiones), etiqueta: "Misiones completadas" }), _jsx(CifraGrande, { valor: fmt(t.temasHechos), etiqueta: "Temas dados", nota: t.temasEnCurso ? `${t.temasEnCurso} en curso` : undefined }), entregas && _jsx(CifraGrande, { valor: fmt(entregas.length), etiqueta: "Planeaciones entregadas", nota: porRevisar ? `${porRevisar} por revisar` : 'Todas revisadas' })] }), _jsx("div", { className: "no-imprimir", children: _jsx(Panel, { titulo: "Para atender", children: _jsx(Alertas, { items: alertas, vacio: "Todos los grupos tienen actividad, autorizaciones y plan." }) }) }), _jsxs("div", { className: "tablero__par", children: [_jsx(Panel, { titulo: "Ejecuci\u00F3n del plan por docente", fin: _jsx("span", { className: "meta", children: "Temas" }), children: ejecucion.some((d) => d.valor || d.resto) ? _jsx(Barras, { datos: ejecucion, leyenda: ['Dados', 'En curso'] }) : _jsx("p", { className: "meta", children: "A\u00FAn no hay temas marcados en los planes de los grupos." }) }), entregas && (_jsx(Panel, { titulo: "Planeaciones entregadas", fin: _jsx(Enlace, { ruta: "/colegio/planeaciones", className: "enlace", children: "Revisar" }), children: planeaciones.some((d) => d.valor || d.resto) ? _jsx(Barras, { datos: planeaciones, leyenda: ['Revisadas', 'Por revisar o en ajuste'] }) : _jsx("p", { className: "meta", children: "Todav\u00EDa ning\u00FAn docente entrega una planeaci\u00F3n." }) }))] }), _jsx(Panel, { titulo: "Participaci\u00F3n por grado", fin: _jsx("span", { className: "meta", children: "Activos esta semana / con cuenta" }), children: participacion.length ? _jsx(Barras, { datos: participacion, maximo: 100 }) : _jsx("p", { className: "meta", children: "Ning\u00FAn grado tiene todav\u00EDa grupos con 5 o m\u00E1s ni\u00F1os autorizados." }) })] }));
}
