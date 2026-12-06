import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Formato del planeador de clase, en cuadrícula como un formato institucional: encabezado
// (institución, docente, área, grado, grupo, fecha, tema, clase, duración), referentes (DBA,
// estándares y desempeños) y la clase por momentos (inicio, desarrollo, cierre) con su tiempo,
// actividades, recursos y evaluación. En celular las filas se apilan; impreso cabe en carta.
// El contenido sale del documento del material; aquí solo se acomoda.
import { createContext, useContext, useEffect, useState } from 'react';
import { Enlace } from '../adultos/base';
import { Icono } from '../adultos/Icono';
import { leer, useCuenta } from '../adultos/cuenta';
import { cartillaMateriales } from './datos';
import { identidadColegio } from '../adultos/docente';
import { COLOR_1, COLOR_2, tintaSobre } from '../adultos/Identidad';
import { Boton } from '../adultos/base';
import { Texto } from './Material';
import { ajustarDuracion, DURACIONES, elegirDuracion, useDuracion } from './duracion';
import './planeador.css';
const NOMBRE_FASE = { inicio: 'Inicio', desarrollo: 'Desarrollo', cierre: 'Cierre' };
/** Título y texto de un momento ("**Apertura.** Cuente…"); `punto`: el título cerraba con punto. */
function partes(m) {
    const r = /^\*\*(.+?)\*\*\s*(.*)$/.exec(m.momento);
    return r ? { titulo: r[1].replace(/[.:]$/, ''), cuerpo: r[2], punto: /[.:]$/.test(r[1]) } : { titulo: m.momento, cuerpo: '', punto: false };
}
/** Un momento sin nada que hacer (las transiciones) no es una fila: sus minutos van aparte. */
const vacio = (m) => !partes(m).cuerpo && !m.material && !m.observar && !m.sinProyector;
/** Fase de cada momento: la del contenido; si no la trae, el primero abre, el de autoevaluar o "Cierre" cierra. */
export function fases(momentos) {
    const conTexto = momentos.map((m, i) => ({ m, i })).filter(({ m }) => !vacio(m));
    const primero = conTexto[0]?.i;
    return momentos.map((m, i) => {
        if (m.fase)
            return m.fase;
        if (/^cierre\b/i.test(partes(m).titulo) || m.ritmo === 'autoevaluar')
            return 'cierre';
        return i === primero ? 'inicio' : 'desarrollo';
    });
}
/** Docente de la planeación cuando la abre otra persona (el coordinador revisando una entrega). */
export const DocenteDelPlan = createContext(undefined);
/** Nombre del docente y de su colegio, si hay sesión; si no, renglones para llenar a mano. */
function useQuien() {
    const ajeno = useContext(DocenteDelPlan);
    const cuenta = useCuenta();
    const perfil = cuenta.tipo === 'dentro' ? cuenta.perfil : undefined;
    const [identidad, setIdentidad] = useState(null);
    const colegioId = perfil?.colegio_id ?? null;
    useEffect(() => {
        let vigente = true;
        identidadColegio(colegioId)
            .then((n) => vigente && setIdentidad(n))
            .catch(() => { });
        return () => {
            vigente = false;
        };
    }, [colegioId]);
    // Área y grado: del catálogo de cartillas (una lectura pequeña); el contenido puede fijarlos.
    const [cartilla, setCartilla] = useState({});
    const id = cartillaMateriales();
    useEffect(() => {
        let vigente = true;
        if (perfil)
            leer('cartillas', `select=materia,grado&id=eq.${encodeURIComponent(id)}`)
                .then((f) => vigente && f[0] && setCartilla(f[0]))
                .catch(() => { });
        return () => {
            vigente = false;
        };
    }, [id, perfil]);
    return { docente: ajeno ?? (perfil?.rol === 'docente' ? perfil.nombre : undefined), colegio: identidad?.nombre ?? null, identidad, area: cartilla.materia ?? undefined, grado: cartilla.grado ? `${cartilla.grado}.°` : undefined };
}
function Celda({ etiqueta, children, ancha }) {
    return (_jsxs("div", { className: `plan-celda${ancha ? ' plan-celda--ancha' : ''}`, children: [_jsx("span", { className: "plan-celda__et", children: etiqueta }), _jsx("span", { className: "plan-celda__val", children: children || _jsx("span", { className: "plan-raya", "aria-label": "Por llenar" }) })] }));
}
function Lista({ items, falta }) {
    if (!items?.length)
        return _jsx("span", { className: "plan-falta", children: falta });
    if (items.length === 1)
        return _jsx(Texto, { t: items[0] });
    return (_jsx("ul", { children: items.map((t, i) => (_jsx("li", { children: _jsx(Texto, { t: t }) }, i))) }));
}
/**
 * `otros`: los materiales del tema según el índice, para saber qué se proyecta y qué se imprime; `temaId` arma
 * el enlace al telón. Sin ellos, cada recurso abre su hoja.
 */
export function FormatoPlaneador({ material: original, nombreTema, rutaMaterial, impreso, otros, temaId }) {
    const quien = useQuien();
    const duracion = useDuracion();
    const material = original.duracionFija ? original : ajustarDuracion(original, duracion);
    const { docente, colegio, identidad, area, grado } = quien;
    const color1 = identidad?.color_1 ?? COLOR_1;
    const color2 = identidad?.color_2 ?? COLOR_2;
    const ref = material.referentes ?? {};
    const momentos = material.bloques.filter((b) => b.tipo === 'momento');
    const fase = fases(momentos);
    const filas = momentos.map((m, i) => ({ m, fase: fase[i] })).filter(({ m }) => !vacio(m));
    const transiciones = momentos.filter(vacio).reduce((a, m) => a + m.minutos, 0);
    const total = momentos.reduce((a, m) => a + m.minutos, 0);
    const observaciones = material.bloques.filter((b) => b.tipo === 'parrafo');
    const notas = material.bloques.find((b) => b.tipo === 'nota');
    // Cada paso abre su recurso sin salir a buscarlo: lo que se proyecta, al telón; lo demás, a su hoja.
    const enlaces = (m) => {
        if (!m.enlaces?.length)
            return null;
        if (impreso)
            return (_jsx("span", { className: "mat-chips", children: m.enlaces.map((e) => (_jsx("span", { className: "mat-chip", children: e.texto }, e.id))) }));
        return (_jsx("span", { className: "plan-recursos", children: m.enlaces.flatMap((e) => {
                const otro = otros?.find((x) => x.id === e.id);
                const nombre = e.texto.toLowerCase();
                const proyectar = otro && otro.proyectar !== 'no' && temaId ? `/proyectar/${temaId}/${e.id}` : undefined;
                const hoja = rutaMaterial ? rutaMaterial(e.id) : undefined;
                if (otros && !otro)
                    return [
                        _jsxs("span", { className: "plan-recurso plan-recurso--falta", children: [e.texto, ": aqu\u00ED ir\u00E1"] }, e.id),
                    ];
                // Lo que se reparte en papel: primero imprimir; su consigna también se puede proyectar.
                if (otro?.tipo === 'ficha' || otro?.tipo === 'casa')
                    return [
                        hoja && (_jsxs(Enlace, { ruta: hoja, className: "plan-recurso", children: [_jsx(Icono, { nombre: "imprimir" }), "Imprimir ", nombre] }, e.id)),
                        proyectar && (_jsxs(Enlace, { ruta: proyectar, className: "plan-recurso", children: [_jsx(Icono, { nombre: "proyectar" }), "Proyectar consigna"] }, `${e.id}-p`)),
                    ];
                if (proyectar)
                    return [
                        _jsxs(Enlace, { ruta: proyectar, className: "plan-recurso plan-recurso--proyectar", children: [_jsx(Icono, { nombre: "proyectar" }), "Proyectar ", nombre] }, e.id),
                    ];
                return [
                    hoja && (_jsxs(Enlace, { ruta: hoja, className: "plan-recurso", children: [_jsx(Icono, { nombre: "documento" }), "Abrir ", nombre] }, e.id)),
                ];
            }) }));
    };
    return (_jsxs("div", { className: "plan-formato", style: { '--plan-color-1': color1, '--plan-color-2': color2, '--plan-tinta-1': tintaSobre(color1) }, children: [!impreso && (_jsxs("div", { className: "plan-acciones no-imprimir", children: [!original.duracionFija && (_jsxs("div", { className: "plan-duracion", role: "group", "aria-label": "Duraci\u00F3n de la clase", children: [_jsx("span", { className: "plan-duracion__et", children: "Duraci\u00F3n" }), DURACIONES.map((d) => (_jsxs("button", { type: "button", className: "boton boton--secundario", "aria-pressed": duracion === d, onClick: () => elegirDuracion(d), children: [d, " min"] }, d)))] })), _jsx(Boton, { icono: "descargar", onClick: () => void import('./word').then((w) => w.descargarPlaneador({ material, nombreTema, docente, colegio, identidad, area: material.referentes?.area ?? area, grado: material.referentes?.grado ?? grado })), children: "Descargar en Word" })] })), _jsxs("div", { className: "plan-membrete", children: [identidad?.escudo ? _jsx("img", { src: identidad.escudo, alt: "", className: "plan-membrete__escudo" }) : _jsx("span", { className: "plan-membrete__escudo plan-membrete__escudo--hueco", children: "Escudo" }), _jsxs("div", { className: "plan-membrete__texto", children: [_jsx("span", { className: "plan-membrete__colegio", children: colegio || 'Institución educativa' }), _jsx("span", { className: "plan-membrete__titulo", children: "Planeador de clase" })] })] }), _jsxs("div", { className: "plan-cab", role: "group", "aria-label": "Datos de la clase", children: [_jsx(Celda, { etiqueta: "Instituci\u00F3n", children: colegio }), _jsx(Celda, { etiqueta: "Docente", children: docente }), _jsx(Celda, { etiqueta: "\u00C1rea", children: ref.area ?? area }), _jsx(Celda, { etiqueta: "Grado", children: ref.grado ?? grado }), _jsx(Celda, { etiqueta: "Grupo" }), _jsx(Celda, { etiqueta: "Fecha" }), _jsx(Celda, { etiqueta: "Tema", children: nombreTema }), _jsxs(Celda, { etiqueta: "Duraci\u00F3n", children: [total, " min", transiciones ? ` (incluye ${transiciones} de transiciones)` : ''] }), _jsx(Celda, { etiqueta: "Clase", ancha: true, children: material.titulo })] }), _jsx("table", { className: "plan-ref", children: _jsxs("tbody", { children: [_jsxs("tr", { children: [_jsx("th", { scope: "row", children: "DBA" }), _jsx("td", { children: _jsx(Lista, { items: ref.dba, falta: "Por definir en la malla de la cartilla" }) })] }), _jsxs("tr", { children: [_jsx("th", { scope: "row", children: "Est\u00E1ndares (EBC)" }), _jsx("td", { children: _jsx(Lista, { items: ref.ebc, falta: "Por definir en la malla de la cartilla" }) })] }), _jsxs("tr", { children: [_jsx("th", { scope: "row", children: "Desempe\u00F1os" }), _jsx("td", { children: _jsx(Lista, { items: ref.desempenos, falta: "Por definir en la malla de la cartilla" }) })] })] }) }), ref.fuente && _jsxs("p", { className: "plan-fuente", children: ["Fuente: ", ref.fuente] }), _jsxs("table", { className: "plan-clase", children: [_jsx("caption", { children: "Momentos de la clase" }), _jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { scope: "col", children: "Momento" }), _jsx("th", { scope: "col", children: "Tiempo" }), _jsx("th", { scope: "col", children: "Actividades" }), _jsx("th", { scope: "col", children: "Recursos" }), _jsx("th", { scope: "col", children: "Evaluaci\u00F3n: qu\u00E9 observar" }), _jsx("th", { scope: "col", children: "Sin proyector" })] }) }), _jsx("tbody", { children: filas.map(({ m, fase: f }, i) => {
                            const { titulo, cuerpo, punto } = partes(m);
                            const nueva = i === 0 || filas[i - 1].fase !== f;
                            const cuantas = filas.filter((x) => x.fase === f).length;
                            return (_jsxs("tr", { className: `plan-fila plan-fila--${f}${nueva ? ' plan-fila--abre' : ''}`, children: [nueva && (_jsx("th", { scope: "rowgroup", rowSpan: cuantas, className: "plan-fase", children: NOMBRE_FASE[f] })), _jsxs("td", { className: "plan-min", "data-etiqueta": "Tiempo", children: [m.minutos, " min"] }), _jsxs("td", { "data-etiqueta": "Actividades", children: [_jsx("strong", { children: titulo }), cuerpo && (_jsxs(_Fragment, { children: [punto ? '. ' : ' ', _jsx(Texto, { t: cuerpo })] }))] }), _jsxs("td", { "data-etiqueta": "Recursos", children: [enlaces(m), m.material && _jsx("span", { className: "plan-material", children: m.material })] }), _jsx("td", { "data-etiqueta": "Evaluaci\u00F3n: qu\u00E9 observar", children: m.observar }), _jsx("td", { "data-etiqueta": "Sin proyector", className: "plan-sin", children: m.sinProyector })] }, i));
                        }) })] }), _jsx("table", { className: "plan-ref plan-pie", children: _jsxs("tbody", { children: [observaciones.length > 0 && (_jsxs("tr", { children: [_jsx("th", { scope: "row", children: "Observaciones" }), _jsx("td", { children: observaciones.map((o, i) => (_jsx("p", { children: _jsx(Texto, { t: o.texto }) }, i))) })] })), _jsxs("tr", { children: [_jsx("th", { scope: "row", children: "Adaptaciones (ritmos y necesidades educativas)" }), _jsx("td", { children: _jsx("span", { className: "plan-raya" }) })] }), _jsxs("tr", { children: [_jsx("th", { scope: "row", children: notas?.etiqueta ?? 'Notas del docente' }), _jsxs("td", { children: [_jsx("span", { className: "plan-raya" }), _jsx("span", { className: "plan-raya" })] })] }), _jsxs("tr", { children: [_jsx("th", { scope: "row", children: "Firma del docente" }), _jsx("td", { children: _jsx("span", { className: "plan-raya" }) })] })] }) })] }));
}
