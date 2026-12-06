import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Plan por grupo en Planear: el plan de cada grupo (temas en orden con fechas y faroles) y, en el
// plan de un tema, las fechas de la clase 1 y la clase 2 para cada grupo. Sin apodos: no lleva cortina.
import { useEffect, useState } from 'react';
import { Boton, Farol, Fila, Panel, Vacio } from './base';
import { Cargado, textoAccion, useCarga } from './comun';
import { cargarGrupos, cartillaDeGrupo } from './docente';
import { fechaCorta } from './docenteComun';
import { cargarPlan, estadoPorFechas, farolClase, guardarPlan } from './planGrupo';
import { useCartillaMateriales } from '../materiales/datos';
const rutaPlan = (t) => `/docente/planear/${encodeURIComponent(t)}`;
/** Los grupos del docente que usan la cartilla que está viendo, cada uno con su plan. */
function usePlanes(cartilla) {
    return useCarga(async () => {
        const grupos = (await cargarGrupos()).filter((g) => cartillaDeGrupo(g) === cartilla);
        const planes = await Promise.all(grupos.map((g) => cargarPlan(g.id, cartilla)));
        return grupos.map((g, i) => ({ grupo: g, plan: planes[i] }));
    }, `planes-${cartilla}`);
}
const fechas = (p) => p?.clase1 || p?.clase2 ? [p.clase1 && `Clase 1: ${fechaCorta(p.clase1)}`, p.clase2 && `Clase 2: ${fechaCorta(p.clase2)}`].filter(Boolean).join(' · ') : 'Sin fechas';
function Faroles({ p }) {
    return (_jsxs("span", { className: "faroles", children: [_jsx(Farol, { estado: farolClase(p, 1), de: "Clase 1" }), _jsx(Farol, { estado: farolClase(p, 2), de: "Clase 2" })] }));
}
// ---------------------------------------------------------------- Planear: plan de cada grupo
export function PlanDeGrupos({ indice }) {
    const cartilla = useCartillaMateriales();
    const carga = usePlanes(cartilla);
    const temas = indice.temas.filter((t) => t.estado === 'listo');
    return (_jsx(Cargado, { carga: carga, children: (lista) => lista.length === 0 ? (_jsx(Panel, { titulo: "Plan de cada grupo", children: _jsx(Vacio, { texto: "Cree un grupo y aqu\u00ED le pone fecha a la clase 1 y a la clase 2 de cada tema.", personaje: null, children: _jsx(Boton, { icono: "crear", ruta: "/docente/grupos", children: "Crear un grupo" }) }) })) : (_jsx(_Fragment, { children: lista.map(({ grupo, plan }) => (_jsxs(Panel, { titulo: `Plan de ${grupo.nombre}`, filas: true, children: [plan.length === 0 && _jsxs("p", { className: "sec plan-grupo__nota", children: ["Elija el primer tema de ", grupo.nombre, " y las fechas de sus dos clases."] }), temas.map((t) => {
                        const p = plan.find((x) => x.tema_id === t.id);
                        return _jsx(Fila, { ruta: rutaPlan(t.id), icono: "planear", titulo: t.nombre, detalle: p?.estado === 'hecho' ? `Hecho · ${fechas(p)}` : fechas(p), fin: _jsx(Faroles, { p: p }) }, t.id);
                    })] }, grupo.id))) })) }));
}
// ---------------------------------------------------------------- Plan de un tema: fechas por grupo
export function FechasDelTema({ tema, nombre }) {
    const cartilla = useCartillaMateriales();
    const carga = usePlanes(cartilla);
    return (_jsx(Cargado, { carga: carga, children: (lista) => lista.length === 0 ? (_jsx(Panel, { titulo: "Fechas de las clases", children: _jsx(Vacio, { texto: `Cree un grupo y aquí le pone fecha a las dos clases de ${nombre.toLowerCase()}.`, personaje: null, children: _jsx(Boton, { icono: "crear", ruta: "/docente/grupos", children: "Crear un grupo" }) }) })) : (_jsx(_Fragment, { children: lista.map(({ grupo, plan }) => (_jsx(FechasGrupo, { grupo: grupo, cartilla: cartilla, tema: tema, inicial: plan.find((p) => p.tema_id === tema) }, grupo.id))) })) }));
}
function FechasGrupo({ grupo, cartilla, tema, inicial }) {
    const [fila, setFila] = useState(inicial);
    const [c1, setC1] = useState(inicial?.clase1 ?? '');
    const [c2, setC2] = useState(inicial?.clase2 ?? '');
    const [estado, setEstado] = useState({});
    useEffect(() => setEstado((e) => (e.aviso ? { ...e, aviso: undefined } : e)), [c1, c2]);
    const id = `fechas-${grupo.id}`;
    const cambio = (c1 || null) !== (fila?.clase1 ?? null) || (c2 || null) !== (fila?.clase2 ?? null);
    async function guardar(extra) {
        const nueva = {
            grupo_id: grupo.id,
            cartilla_id: cartilla,
            tema_id: tema,
            clase1: c1 || null,
            clase2: c2 || null,
            estado: fila?.estado === 'hecho' ? 'hecho' : estadoPorFechas(c1 || null),
            ...extra,
        };
        setEstado({ ocupado: true });
        try {
            setFila(await guardarPlan(nueva));
            setEstado({ aviso: extra?.estado === 'hecho' ? 'Marcado como dado' : extra?.estado ? 'Vuelve a estar pendiente' : 'Fechas guardadas' });
        }
        catch (e) {
            setEstado({ error: textoAccion(e) });
        }
    }
    const enviar = (e) => {
        e.preventDefault();
        void guardar();
    };
    return (_jsx(Panel, { titulo: `Fechas de ${grupo.nombre}`, fin: _jsx(Faroles, { p: fila }), children: _jsxs("form", { className: "plan-grupo", onSubmit: enviar, children: [_jsxs("div", { className: "plan-grupo__fechas", children: [_jsxs("div", { className: "campo", children: [_jsx("label", { htmlFor: `${id}-1`, children: "Clase 1" }), _jsx("input", { id: `${id}-1`, type: "date", value: c1, onChange: (e) => setC1(e.target.value) })] }), _jsxs("div", { className: "campo", children: [_jsx("label", { htmlFor: `${id}-2`, children: "Clase 2" }), _jsx("input", { id: `${id}-2`, type: "date", value: c2, onChange: (e) => setC2(e.target.value) })] })] }), estado.error && (_jsx("p", { className: "mensaje mensaje--error", role: "alert", children: estado.error })), estado.aviso && (_jsx("p", { className: "mensaje mensaje--ok", role: "status", children: estado.aviso })), _jsxs("div", { className: "mat-acciones", children: [_jsx(Boton, { variante: "primario", tipo: "submit", disabled: estado.ocupado || !cambio, children: "Guardar fechas" }), fila && (fila.estado === 'hecho' ? (_jsx(Boton, { disabled: estado.ocupado, onClick: () => void guardar({ estado: estadoPorFechas(c1 || null) }), children: "Volver a pendiente" })) : (_jsx(Boton, { disabled: estado.ocupado, onClick: () => void guardar({ estado: 'hecho' }), children: "Marcar como dado" })))] })] }) }));
}
