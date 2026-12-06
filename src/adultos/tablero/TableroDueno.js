import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Tablero del dueño (/plataforma/tablero): cómo va cada colegio. Lee las mismas cifras sumadas por
// grupo que ve el coordinador (`cifras_grupos` con el colegio), más docentes y cartillas.
import { descargarTablero } from './excel';
import { Boton, Encabezado, Enlace, Panel, Vacio } from '../base';
import { Cargado, useCarga, useTitulo } from '../comun';
import { cifrasGrupos, listarColegios, listarHabilitadas, listarPersonas } from '../datos';
import { Alertas, Barras, Cifra as CifraGrande, Cifras } from './graficos';
import { totales } from './ResumenColegio';
import { porciento, useEnVivo } from './vivo';
async function leerTablero() {
    const [colegios, personas, habilitadas] = await Promise.all([listarColegios(), listarPersonas(), listarHabilitadas()]);
    const cifras = await Promise.all(colegios.map((c) => cifrasGrupos(c.id).catch(() => [])));
    return colegios.map((c, i) => ({
        // Un colegio desactivado sigue contando (sus datos quedan), marcado como tal.
        c: c.activo === false ? { ...c, nombre: `${c.nombre} (desactivado)` } : c,
        grupos: cifras[i],
        docentes: personas.filter((p) => p.colegio_id === c.id && p.rol === 'docente' && p.activo !== false).length,
        cartillas: habilitadas.filter((h) => h.colegio_id === c.id).length,
        t: totales(cifras[i]),
    }));
}
const fmt = (n) => n.toLocaleString('es-CO');
export function TableroDueno() {
    useTitulo('Tablero de colegios');
    const carga = useCarga(leerTablero, 'tablero-dueno');
    const hora = useEnVivo(carga.recargar, Boolean(carga.datos));
    return (_jsxs("div", { className: "tablero", children: [_jsxs("div", { className: "cabeza-pagina", children: [_jsx(Encabezado, { titulo: "Tablero de colegios", meta: `Se actualiza solo · ${hora}` }), _jsxs("div", { className: "no-imprimir", children: [_jsx(Boton, { icono: "descargar", onClick: () => descargarTablero('Tablero de colegios'), children: "Descargar en Excel" }), _jsx(Boton, { icono: "imprimir", onClick: () => window.print(), children: "Imprimir" })] })] }), _jsx(Cargado, { carga: carga, children: (filas) => {
                    if (!filas.length)
                        return (_jsx(Panel, { children: _jsx(Vacio, { titulo: "Todav\u00EDa no hay colegios", texto: "Cuando cree el primero, aqu\u00ED ver\u00E1 su uso.", children: _jsx(Boton, { variante: "primario", icono: "crear", ruta: "/plataforma/colegios/nuevo", children: "Crear colegio" }) }) }));
                    const todo = totales(filas.flatMap((f) => f.grupos));
                    const docentes = filas.reduce((a, f) => a + f.docentes, 0);
                    const activos = filas
                        .filter((f) => f.t.conCuenta)
                        .map((f) => ({ etiqueta: f.c.nombre, nombre: f.c.nombre, valor: Math.round((f.t.semana / f.t.conCuenta) * 100), texto: porciento(f.t.semana, f.t.conCuenta) }));
                    const alertas = filas.filter((f) => f.c.activo !== false).flatMap((f) => {
                        const a = [];
                        if (!f.cartillas)
                            a.push({ titulo: `${f.c.nombre}: sin cartilla habilitada` });
                        if (!f.docentes)
                            a.push({ titulo: `${f.c.nombre}: sin docentes`, detalle: 'Invite al coordinador o a los docentes desde la ficha del colegio.' });
                        else if (!f.grupos.length)
                            a.push({ titulo: `${f.c.nombre}: sin grupos`, detalle: `${f.docentes} ${f.docentes === 1 ? 'docente' : 'docentes'}, ningún grupo creado.` });
                        else if (f.t.conCuenta && !f.t.semana)
                            a.push({ titulo: `${f.c.nombre}: sin actividad esta semana` });
                        return a;
                    });
                    return (_jsxs(_Fragment, { children: [_jsxs(Cifras, { children: [_jsx(CifraGrande, { valor: fmt(filas.length), etiqueta: "Colegios" }), _jsx(CifraGrande, { valor: fmt(docentes), etiqueta: "Docentes", nota: `${fmt(todo.grupos)} grupos` }), _jsx(CifraGrande, { valor: fmt(todo.semana), de: `de ${fmt(todo.conCuenta)}`, etiqueta: "Ni\u00F1os activos esta semana", nota: todo.conCuenta ? porciento(todo.semana, todo.conCuenta) : undefined }), _jsx(CifraGrande, { valor: fmt(todo.misiones), etiqueta: "Misiones completadas" }), _jsx(CifraGrande, { valor: fmt(todo.temasHechos), etiqueta: "Temas dados" })] }), _jsx(Panel, { titulo: "Para atender", children: _jsx(Alertas, { items: alertas, vacio: "Todos los colegios tienen cartilla, grupos y actividad esta semana." }) }), _jsx(Panel, { titulo: "Ni\u00F1os activos esta semana", fin: _jsx("span", { className: "meta", children: "Por colegio, de los que tienen cuenta" }), children: activos.length ? _jsx(Barras, { datos: activos, maximo: 100 }) : _jsx("p", { className: "meta", children: "Ning\u00FAn colegio tiene todav\u00EDa grupos con 5 o m\u00E1s ni\u00F1os autorizados." }) }), _jsx(Panel, { titulo: "Cada colegio", children: _jsx("div", { className: "t-tabla-caja", children: _jsxs("table", { className: "t-tabla", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { scope: "col", children: "Colegio" }), _jsx("th", { scope: "col", children: "Docentes" }), _jsx("th", { scope: "col", children: "Grupos" }), _jsx("th", { scope: "col", children: "Con cuenta" }), _jsx("th", { scope: "col", children: "Activos semana" }), _jsx("th", { scope: "col", children: "Activos mes" }), _jsx("th", { scope: "col", children: "Misiones" }), _jsx("th", { scope: "col", children: "Temas dados" })] }) }), _jsx("tbody", { children: filas.map((f) => (_jsxs("tr", { children: [_jsx("th", { scope: "row", children: _jsx(Enlace, { ruta: `/plataforma/colegios/${f.c.id}`, className: "enlace", children: f.c.nombre }) }), _jsx("td", { children: fmt(f.docentes) }), _jsx("td", { children: fmt(f.t.grupos) }), _jsx("td", { children: fmt(f.t.conCuenta) }), _jsx("td", { children: fmt(f.t.semana) }), _jsx("td", { children: fmt(f.t.mes) }), _jsx("td", { children: fmt(f.t.misiones) }), _jsx("td", { children: fmt(f.t.temasHechos) })] }, f.c.id))) })] }) }) }), _jsx("p", { className: "t-nota", children: "Los grupos con menos de 5 ni\u00F1os autorizados no suman cifras de ni\u00F1os, porque el tablero sirve para acompa\u00F1ar a los colegios y no para compararlos en p\u00FAblico." })] }));
                } })] }));
}
