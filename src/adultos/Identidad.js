import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Identidad del colegio en sus impresos: escudo y dos colores. La usan el dueño (ficha del
// colegio) y el coordinador (Cuenta). El escudo se achica en el navegador a un PNG de 240 px como
// máximo, para que quepa en la base y en el Word que se descarga. El modo estudiante no la usa.
import { useEffect, useState } from 'react';
import { Boton, Panel } from './base';
import { textoAccion } from './comun';
import { guardarIdentidad, identidadColegio } from './docente';
export const COLOR_1 = '#2a1458';
export const COLOR_2 = '#f5c542';
const LARGO_MAXIMO = 200000;
/** Blanco o tinta sobre un color de fondo, según cuánto brilla. */
export function tintaSobre(c) {
    const n = parseInt(c.replace('#', ''), 16);
    const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    return 0.299 * r + 0.587 * g + 0.114 * b > 160 ? '#1f2430' : '#ffffff';
}
/** Lee la imagen elegida y la devuelve como PNG pequeño (data URL). */
async function achicar(archivo) {
    const url = URL.createObjectURL(archivo);
    try {
        const img = await new Promise((ok, mal) => {
            const i = new Image();
            i.onload = () => ok(i);
            i.onerror = () => mal(new Error('imagen'));
            i.src = url;
        });
        for (const lado of [240, 180, 120]) {
            const k = Math.min(1, lado / Math.max(img.naturalWidth, img.naturalHeight));
            const c = document.createElement('canvas');
            c.width = Math.max(1, Math.round(img.naturalWidth * k));
            c.height = Math.max(1, Math.round(img.naturalHeight * k));
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            const png = c.toDataURL('image/png');
            if (png.length <= LARGO_MAXIMO)
                return png;
        }
        throw new Error('grande');
    }
    finally {
        URL.revokeObjectURL(url);
    }
}
/** Franja de encabezado tal como sale en la planeación: escudo, nombre y colores. */
export function MuestraEncabezado({ nombre, escudo, color1, color2 }) {
    return (_jsxs("div", { className: "identidad-muestra", style: { borderColor: color1 }, "aria-label": "As\u00ED sale el encabezado de las planeaciones", children: [escudo ? _jsx("img", { src: escudo, alt: "" }) : _jsx("span", { className: "identidad-muestra__hueco", children: "Escudo" }), _jsxs("div", { children: [_jsx("strong", { style: { color: color1 }, children: nombre }), _jsx("span", { children: "Planeador de clase" })] }), _jsx("span", { className: "identidad-muestra__raya", style: { background: color2 } })] }));
}
export function IdentidadColegio({ colegioId, sinRed }) {
    const [nombre, setNombre] = useState('');
    const [escudo, setEscudo] = useState(null);
    const [color1, setColor1] = useState(COLOR_1);
    const [color2, setColor2] = useState(COLOR_2);
    const [estado, setEstado] = useState();
    const [ocupado, setOcupado] = useState(false);
    useEffect(() => {
        let vigente = true;
        identidadColegio(colegioId, true)
            .then((d) => {
            if (!vigente || !d)
                return;
            setNombre(d.nombre);
            setEscudo(d.escudo);
            setColor1(d.color_1 ?? COLOR_1);
            setColor2(d.color_2 ?? COLOR_2);
        })
            .catch(() => { });
        return () => {
            vigente = false;
        };
    }, [colegioId]);
    const elegir = async (e) => {
        const archivo = e.target.files?.[0];
        e.target.value = '';
        if (!archivo)
            return;
        setEstado(undefined);
        try {
            setEscudo(await achicar(archivo));
        }
        catch {
            setEstado({ tipo: 'error', texto: 'No se pudo leer esa imagen. Pruebe con una foto o un PNG del escudo.' });
        }
    };
    const guardar = async () => {
        setOcupado(true);
        setEstado(undefined);
        try {
            await guardarIdentidad(colegioId, { escudo, color_1: color1, color_2: color2 });
            setEstado({ tipo: 'ok', texto: 'Guardado, de modo que las planeaciones ya salen así.' });
        }
        catch (falla) {
            setEstado({ tipo: 'error', texto: textoAccion(falla) });
        }
        finally {
            setOcupado(false);
        }
    };
    return (_jsxs(Panel, { titulo: "Escudo y colores del colegio", children: [_jsx("p", { className: "sec", children: "Salen en el encabezado de las planeaciones y hojas que imprimen o descargan sus docentes, pero los ni\u00F1os no los ven." }), _jsx(MuestraEncabezado, { nombre: nombre || 'Nombre del colegio', escudo: escudo, color1: color1, color2: color2 }), _jsxs("div", { className: "identidad-campos", children: [_jsxs("label", { className: "boton boton--secundario identidad-subir", children: [escudo ? 'Cambiar escudo' : 'Subir escudo', _jsx("input", { type: "file", accept: "image/*", onChange: (e) => void elegir(e) })] }), escudo && (_jsx(Boton, { variante: "texto", onClick: () => setEscudo(null), children: "Quitar escudo" })), _jsxs("label", { className: "identidad-color", children: [_jsx("input", { type: "color", value: color1, onChange: (e) => setColor1(e.target.value) }), "Color principal"] }), _jsxs("label", { className: "identidad-color", children: [_jsx("input", { type: "color", value: color2, onChange: (e) => setColor2(e.target.value) }), "Color de acento"] })] }), _jsx(Boton, { variante: "primario", onClick: () => void guardar(), disabled: ocupado || sinRed, children: ocupado ? 'Guardando…' : 'Guardar escudo y colores' }), _jsx("p", { className: `mensaje${estado ? ` mensaje--${estado.tipo}` : ''}`, role: "status", children: estado?.texto })] }));
}
