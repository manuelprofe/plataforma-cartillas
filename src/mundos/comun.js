import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Lo que comparten los mundos propios de cada materia (camino de Cuadrito, biblioteca de
// Renglón): en qué estado está cada misión, cómo se agrupan por tema y cómo se entra a una
// (el guía dice su frase de "antes" y luego se abre el juego).
import { useEffect, useState } from 'react';
import { Dialogo } from '../Dialogo';
import { Vestidor } from '../Vestidor';
import { callar, decir, sonar } from '../audio';
import { periodoAbierto, periodoPorCelebrar } from '../periodos';
import { marcarVista } from '../progreso';
/**
 * Estado de cada misión. En orden ('camino'), cada una despierta al terminar la anterior; si no,
 * valen sus `requiere` y `requiereAlguna` (cada estante de la biblioteca abre su primer libro).
 */
export function estados(misiones, progreso, enOrden) {
    const hecha = (id) => Boolean(progreso.misiones[id]);
    const abierto = periodoAbierto(misiones, progreso);
    return misiones.map((m, i) => {
        if (hecha(m.id))
            return 'hecha';
        // Un periodo se abre cuando el anterior está completo (las Mission Stars no abren periodos).
        if ((m.periodo ?? 1) > abierto)
            return 'dormida';
        if (enOrden)
            return i === 0 || hecha(misiones[i - 1].id) ? 'libre' : 'dormida';
        if (m.requiere && !hecha(m.requiere))
            return 'dormida';
        if (m.requiereAlguna && !m.requiereAlguna.some(hecha))
            return 'dormida';
        return 'libre';
    });
}
/** Grupos de misiones seguidas que comparten tema (una zona del contenido); el repaso va aparte. */
export function porTema(misiones) {
    const grupos = [];
    misiones.forEach((m, i) => {
        const tema = m.familia?.tema ?? 'repaso';
        const ultimo = grupos[grupos.length - 1];
        if (ultimo && ultimo.tema === tema)
            ultimo.indices.push(i);
        else
            grupos.push({ tema, indices: [i] });
    });
    return grupos;
}
/** Charla antes de una misión (o una frase suelta del guía) y la entrada al juego. */
export function useEntrada({ territorio, base, voz, onEntrar }) {
    const [charla, setCharla] = useState(null);
    const guia = territorio.guia;
    const abrir = (indice) => {
        sonar('toque');
        callar();
        // Tocar otra vez el mismo libro o parada mientras el guía habla también entra: el niño no
        // tiene que encontrar el botón de seguir.
        if (charla?.indice === indice) {
            setCharla(null);
            onEntrar(indice);
            return;
        }
        const m = territorio.misiones[indice];
        if (m.antes.length)
            setCharla({ lineas: m.antes, indice });
        else
            onEntrar(indice);
    };
    const decirGuia = (texto) => {
        callar();
        setCharla({ lineas: [{ quien: guia, es: texto, en: texto }] });
    };
    const dialogo = charla && (_jsx(Dialogo, { lineas: charla.lineas, escenas: {}, personajes: territorio.personajes, base: base, modo: "es", vozIngles: voz, vozEspanol: voz, onDestino: () => { }, onCerrar: () => {
            const indice = charla.indice;
            setCharla(null);
            if (indice !== undefined)
                onEntrar(indice);
        } }));
    return { abrir, decirGuia, dialogo, hablando: Boolean(charla), decir: (t) => decir(t, voz) };
}
/** Botón para vestir al héroe (las calcomanías abren piezas) y su panel. */
export function useVestidor({ heroe, base, progreso, vestidor, alTocarCerrada }) {
    const [abierto, setAbierto] = useState(false);
    const nueva = vestidor.accesorios.some((a) => progreso.estrellas >= a.estrellas && !progreso.accesoriosVistos?.includes(a.id));
    const boton = (_jsxs("button", { type: "button", className: `utiles__vestidor${nueva ? ' es-nuevo' : ''}`, onClick: () => (sonar('toque'), setAbierto(true)), "aria-label": nueva ? 'Vestir al personaje: hay algo nuevo' : 'Vestir al personaje', children: [_jsx("img", { src: base + heroe.imagen, alt: "", width: "56", height: "56", draggable: false }), nueva && _jsx("small", { children: "\uD83C\uDF81" })] }));
    const panel = abierto && (_jsx(Vestidor, { heroe: heroe, accesorios: vestidor.accesorios, estelas: vestidor.estelas, estela: vestidor.estela, estrellas: progreso.estrellas, puestos: progreso.accesorios ?? {}, vistos: progreso.accesoriosVistos ?? [], base: base, alTocarCerrada: alTocarCerrada, onCerrar: () => (callar(), setAbierto(false)) }));
    return { boton, panel, abierto };
}
/**
 * Al abrirse un periodo nuevo, el guía lo celebra una vez con la bienvenida de ese periodo.
 * Devuelve true si celebró, para que el saludo de siempre no hable encima.
 */
export function useCelebrarPeriodo(misiones, progreso, periodos, decirGuia) {
    const p = periodoPorCelebrar(misiones, progreso);
    useEffect(() => {
        if (p === null)
            return;
        const t = window.setTimeout(() => {
            sonar('fiesta');
            decirGuia(periodos[p - 1]?.bienvenida ?? '¡Se abrió un camino nuevo!');
            marcarVista(`periodo-${p}`);
        }, 700);
        return () => clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return p !== null;
}
