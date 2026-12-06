import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/** Las piezas elegidas que de verdad se pueden llevar: existen y ya se abrieron. */
export function accesoriosPuestos(accesorios, elegidos, estrellas) {
    return accesorios.filter((a) => elegidos?.[a.ranura] === a.id && estrellas >= a.estrellas);
}
export function Figura({ heroe, puestos, base, ancho, ref }) {
    const alto = heroe.alto ? Math.round((heroe.alto / heroe.ancho) * ancho) : undefined;
    return (_jsxs("div", { ref: ref, className: "figura", style: { width: ancho }, children: [_jsx("img", { className: "figura__heroe", src: base + heroe.imagen, alt: heroe.nombre, width: ancho, height: alto, draggable: false }), puestos.map((a) => {
                const ancla = heroe.anclas?.[a.ranura];
                if (!ancla)
                    return null;
                const lugar = { '--x': ancla.x, '--y': ancla.y, '--ancho': a.ancho * ancla.escala, '--px': a.punto[0], '--py': a.punto[1] };
                return _jsx("img", { className: `figura__accesorio figura__accesorio--${a.ranura}`, src: base + a.imagen, alt: "", width: "128", height: "128", draggable: false, style: lugar }, a.id);
            })] }));
}
