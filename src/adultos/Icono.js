import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Iconos de línea de los modos de adultos. Trazos copiados de Lucide (https://lucide.dev,
// licencia ISC): solo los que se usan, para no sumar la librería entera.
// Se dibujan a 20 px, línea 1,75, con el color del texto (esqueleto §5).
const TRAZOS = {
    inicio: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }), _jsx("path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" })] })),
    grupos: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }), _jsx("circle", { cx: "9", cy: "7", r: "4" }), _jsx("path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }), _jsx("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })] })),
    planear: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M8 2v4" }), _jsx("path", { d: "M16 2v4" }), _jsx("rect", { width: "18", height: "18", x: "3", y: "4", rx: "2" }), _jsx("path", { d: "M3 10h18" })] })),
    calendario: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M8 2v4" }), _jsx("path", { d: "M16 2v4" }), _jsx("rect", { width: "18", height: "18", x: "3", y: "4", rx: "2" }), _jsx("path", { d: "M3 10h18" }), _jsx("path", { d: "M8 14h.01" }), _jsx("path", { d: "M12 14h.01" }), _jsx("path", { d: "M16 14h.01" }), _jsx("path", { d: "M8 18h.01" }), _jsx("path", { d: "M12 18h.01" }), _jsx("path", { d: "M16 18h.01" })] })),
    proyectar: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M2 3h20" }), _jsx("path", { d: "M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" }), _jsx("path", { d: "m7 21 5-5 5 5" })] })),
    juegos: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M6 11h4" }), _jsx("path", { d: "M8 9v4" }), _jsx("path", { d: "M15 12h.01" }), _jsx("path", { d: "M18 10h.01" }), _jsx("path", { d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" })] })),
    mas: (_jsxs(_Fragment, { children: [_jsx("circle", { cx: "12", cy: "12", r: "1" }), _jsx("circle", { cx: "19", cy: "12", r: "1" }), _jsx("circle", { cx: "5", cy: "12", r: "1" })] })),
    guardado: (_jsxs(_Fragment, { children: [_jsx("circle", { cx: "12", cy: "12", r: "10" }), _jsx("path", { d: "m9 12 2 2 4-4" })] })),
    estrella: (_jsx("path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" })),
    lista: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M3 12h.01" }), _jsx("path", { d: "M3 18h.01" }), _jsx("path", { d: "M3 6h.01" }), _jsx("path", { d: "M8 12h13" }), _jsx("path", { d: "M8 18h13" }), _jsx("path", { d: "M8 6h13" })] })),
    ojoTachado: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" }), _jsx("path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }), _jsx("path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" }), _jsx("path", { d: "m2 2 20 20" })] })),
    uso: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }), _jsx("path", { d: "M18 17V9" }), _jsx("path", { d: "M13 17V5" }), _jsx("path", { d: "M8 17v-3" })] })),
    materiales: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M12 7v14" }), _jsx("path", { d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" })] })),
    cierre: (_jsxs(_Fragment, { children: [_jsx("rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }), _jsx("path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }), _jsx("path", { d: "M10 12h4" })] })),
    colegio: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M14 22v-4a2 2 0 1 0-4 0v4" }), _jsx("path", { d: "m18 10 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.382a1 1 0 0 1 .553-.894L6 10" }), _jsx("path", { d: "M18 5v17" }), _jsx("path", { d: "m4 6 7.106-3.553a2 2 0 0 1 1.788 0L20 6" }), _jsx("path", { d: "M6 5v17" }), _jsx("circle", { cx: "12", cy: "9", r: "2" })] })),
    cartillas: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }), _jsx("path", { d: "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" }), _jsx("path", { d: "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" })] })),
    documento: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }), _jsx("path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }), _jsx("path", { d: "M10 9H8" }), _jsx("path", { d: "M16 13H8" }), _jsx("path", { d: "M16 17H8" })] })),
    cuenta: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }), _jsx("circle", { cx: "12", cy: "7", r: "4" })] })),
    registro: (_jsxs(_Fragment, { children: [_jsx("rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1" }), _jsx("path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }), _jsx("path", { d: "M12 11h4" }), _jsx("path", { d: "M12 16h4" }), _jsx("path", { d: "M8 11h.01" }), _jsx("path", { d: "M8 16h.01" })] })),
    ayuda: (_jsxs(_Fragment, { children: [_jsx("circle", { cx: "12", cy: "12", r: "10" }), _jsx("path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" }), _jsx("path", { d: "M12 17h.01" })] })),
    descargar: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M12 15V3" }), _jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }), _jsx("path", { d: "m7 10 5 5 5-5" })] })),
    salir: (_jsxs(_Fragment, { children: [_jsx("path", { d: "m16 17 5-5-5-5" }), _jsx("path", { d: "M21 12H9" }), _jsx("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" })] })),
    sinRed: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M12 20h.01" }), _jsx("path", { d: "M8.5 16.429a5 5 0 0 1 7 0" }), _jsx("path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69" }), _jsx("path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523" }), _jsx("path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643" }), _jsx("path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764" }), _jsx("path", { d: "m2 2 20 20" })] })),
    crear: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M5 12h14" }), _jsx("path", { d: "M12 5v14" })] })),
    marca: _jsx("path", { d: "M20 6 9 17l-5-5" }),
    subir: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M12 13v8" }), _jsx("path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" }), _jsx("path", { d: "m8 17 4-4 4 4" })] })),
    imprimir: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }), _jsx("path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" }), _jsx("rect", { x: "6", y: "14", width: "12", height: "8", rx: "1" })] })),
    siguiente: _jsx("path", { d: "m9 18 6-6-6-6" }),
    anterior: _jsx("path", { d: "m15 18-6-6 6-6" }),
    sonido: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }), _jsx("path", { d: "M16 9a5 5 0 0 1 0 6" }), _jsx("path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728" })] })),
    despacio: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M5 22h14" }), _jsx("path", { d: "M5 2h14" }), _jsx("path", { d: "M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" }), _jsx("path", { d: "M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" })] })),
    reproducir: _jsx("polygon", { points: "6 3 20 12 6 21 6 3" }),
    pausa: (_jsxs(_Fragment, { children: [_jsx("rect", { x: "14", y: "4", width: "4", height: "16", rx: "1" }), _jsx("rect", { x: "6", y: "4", width: "4", height: "16", rx: "1" })] })),
    cerrar: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M18 6 6 18" }), _jsx("path", { d: "m6 6 12 12" })] })),
    volver: (_jsxs(_Fragment, { children: [_jsx("path", { d: "m12 19-7-7 7-7" }), _jsx("path", { d: "M19 12H5" })] })),
};
export function Icono({ nombre }) {
    return (_jsx("svg", { className: "icono", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: TRAZOS[nombre] }));
}
