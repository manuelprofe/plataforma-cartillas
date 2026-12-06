import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Resumen para la familia: una página tranquila para el adulto, que también se imprime.
// Abre con lo logrado y cierra con una sugerencia. Sin notas, porcentajes ni comparaciones:
// lo que falta se nombra como "para seguir practicando" (pedagogía, ronda 1, sección 4).
// Todo sale del progreso y del paquete de la cartilla. Aquí viven también "Empezar de nuevo",
// los niños guardados en este celular y la entrada discreta de los adultos (esqueleto.md §1.4).
// Se entra con un reto que un niño que no lee no resuelve.
import { useEffect, useState } from 'react';
import { callar, decir, sonar } from './audio';
import { diaDe, hayAvanceBorrado, hayRespaldoInvitado, INVITADO, perfilActivo, recuperarProgreso, useActivo, useProgreso, usarPerfil } from './progreso';
import { olvidarMundo } from './Mundo';
import { invitadoUsado, quitarPerfil, usePerfiles } from './perfiles';
import { BotonSostenido } from './BotonSostenido';
import { navegar } from './navegacion';
const MAX_PRACTICAR = 3;
const MS_BORRAR = 2000;
const veces = (n) => (n === 1 ? '1 vez' : `${n} veces`);
/** "a, b y c" */
const lista = (partes) => (partes.length < 2 ? partes.join('') : `${partes.slice(0, -1).join(', ')} y ${partes[partes.length - 1]}`);
const UNIDADES = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
const VEINTI = ['', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
const DECENAS = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
/** 21 a 99 sin decenas exactas, en letras. */
const enLetras = (n) => (n < 30 ? VEINTI[n - 20] : `${DECENAS[Math.floor(n / 10)]} y ${UNIDADES[n % 10]}`);
const azar = () => {
    let n = 0;
    while (n % 10 === 0)
        n = 21 + Math.floor(Math.random() * 79);
    return n;
};
/** Reto para adultos: "Toque el número veintisiete". Al fallar, otro número; sin castigo. */
function Reto({ onBien, onVolver }) {
    const nuevo = () => {
        const n = azar();
        // Distractores que se parecen: las cifras al revés y vecinos.
        const otros = new Set();
        for (const c of [(n % 10) * 10 + Math.floor(n / 10), n + 10, n - 10, n + 1, n - 1, n + 11])
            if (c !== n && c > 10 && c < 100 && otros.size < 3)
                otros.add(c);
        return { n, opciones: [n, ...otros].sort(() => Math.random() - 0.5) };
    };
    const [reto, setReto] = useState(nuevo);
    const [otraVez, setOtraVez] = useState(false);
    return (_jsx("div", { className: "familia", children: _jsxs("div", { className: "familia__hoja familia__reto", children: [_jsxs("header", { className: "familia__cabeza", children: [_jsx("h1", { children: "Para la familia" }), _jsx("button", { type: "button", className: "familia__boton", onClick: onVolver, children: "Volver al juego" })] }), _jsx("p", { children: "Esta parte es para los adultos." }), _jsxs("p", { className: "familia__privacidad", children: ["As\u00ED cuidamos los datos de su hijo o hija: ", _jsx("a", { href: "/privacidad/", children: "pol\u00EDtica de privacidad" }), "."] }), _jsxs("p", { className: "familia__pregunta", "aria-live": "polite", children: [otraVez ? 'Probemos con otro. ' : '', "Toque el n\u00FAmero ", _jsx("strong", { children: enLetras(reto.n) }), "."] }), _jsx("div", { className: "familia__numeros", children: reto.opciones.map((o) => (_jsx("button", { type: "button", className: "familia__numero", onClick: () => {
                            if (o === reto.n)
                                onBien();
                            else {
                                setOtraVez(true);
                                setReto(nuevo());
                            }
                        }, children: o }, o))) })] }) }));
}
export function Familia(props) {
    const [abierta, setAbierta] = useState(false);
    return abierta ? _jsx(Resumen, { ...props }) : _jsx(Reto, { onBien: () => setAbierta(true), onVolver: props.onVolver });
}
function Resumen({ cartilla, territorio, base, onVolver, onBorrar }) {
    const progreso = useProgreso();
    const activo = useActivo();
    const perfiles = usePerfiles();
    const [leyendo, setLeyendo] = useState(false);
    const [borrar, setBorrar] = useState(false);
    const [aviso, setAviso] = useState('');
    // Niño con juego sin subir que el adulto quiere quitar igual (pide confirmación).
    const [descartando, setDescartando] = useState(null);
    const [confirmarDescarte, setConfirmarDescarte] = useState(false);
    useEffect(() => callar, []);
    /** Cambia el niño que se ve; el mundo del mapa también se olvida para que el otro no herede posición ni brillos. */
    const cambiarNino = (id) => {
        if (id === perfilActivo())
            return;
        usarPerfil(id);
        olvidarMundo();
    };
    // Niños de este celular: los de tarjeta y el invitado, si ya jugó.
    const ninos = [...perfiles.map((p) => ({ id: p.id, apodo: p.apodo, avatar: p.avatar })), ...(invitadoUsado() || !perfiles.length || hayRespaldoInvitado() ? [{ id: INVITADO, apodo: 'Sin tarjeta', avatar: undefined }] : [])];
    // Se muestra siempre el resumen de un niño de la lista (el invitado vacío no aparece en ella).
    const primero = ninos[0]?.id;
    const enLista = ninos.some((n) => n.id === activo);
    useEffect(() => {
        if (!enLista && primero)
            cambiarNino(primero);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [enLista, primero]);
    const imagenDe = (avatar) => base + (cartilla.heroes.find((h) => h.id === avatar)?.imagen ?? cartilla.imagenes?.portada ?? '');
    const quitar = (id, descartar = false) => {
        setAviso('');
        setDescartando(null);
        const activoAntes = perfilActivo();
        void quitarPerfil(id, descartar).then((r) => {
            if (r === 'pendiente') {
                setDescartando(id);
                setAviso('Ese niño tiene juego sin subir, así que conéctese a internet y vuelva a intentarlo para no perderlo; además, para subirlo, el niño debe volver a entrar con su tarjeta y tener internet.');
            }
            else if (activoAntes === id)
                olvidarMundo();
        });
    };
    const nombreDescartando = perfiles.find((p) => p.id === descartando)?.apodo;
    const hechas = territorio.misiones.filter((m) => progreso.misiones[m.id]);
    const faroles = territorio.misiones.filter((m) => !m.opcional);
    const encendidos = faroles.filter((m) => progreso.misiones[m.id]).length;
    // Días de práctica de los últimos siete (contando hoy).
    const haceUnaSemana = new Date();
    haceUnaSemana.setDate(haceUnaSemana.getDate() - 6);
    const dias = (progreso.dias ?? []).filter((d) => d >= diaDe(haceUnaSemana)).length;
    // Lo que ya reconoce, por tema: palabras de misiones completas que no están por repasar.
    const porRepasar = new Set(progreso.repasar.map((p) => p.en));
    const temas = new Map();
    for (const m of hechas) {
        const tema = m.familia?.tema ?? '';
        const palabras = temas.get(tema) ?? [];
        m.palabras.forEach((p) => !porRepasar.has(p.en) && !palabras.some((q) => q.en === p.en) && palabras.push(p));
        temas.set(tema, palabras);
    }
    const reconoce = [...temas].filter(([, palabras]) => palabras.length);
    const repetidas = hechas.filter((m) => progreso.misiones[m.id].veces > 1);
    const mejoradas = repetidas.filter((m) => progreso.misiones[m.id].mejoras);
    const superadas = (progreso.superadas ?? []).filter((en) => !porRepasar.has(en));
    const practicar = progreso.repasar.slice(0, MAX_PRACTICAR);
    const sentir = [3, 2, 1].map((valor) => hechas.filter((m) => progreso.misiones[m.id].autoeval === valor).length);
    const CARAS = ['😄', '🙂', '🤔'];
    const NOMBRE_CARA = ['contento', 'tranquilo', 'pensativo'];
    // La idea para hacer juntos: la del tema con más palabras por practicar; si no hay, la del último tema jugado.
    const conIdea = territorio.misiones.filter((m) => m.familia);
    const pendientes = (m) => m.palabras.filter((p) => porRepasar.has(p.en)).length;
    const ultima = [...progreso.registro].reverse().find((e) => conIdea.some((m) => m.id === e.mision))?.mision;
    const deLaIdea = [...conIdea].sort((a, b) => pendientes(b) - pendientes(a)).find((m) => pendientes(m) > 0) ?? conIdea.find((m) => m.id === ultima) ?? hechas.find((m) => m.familia);
    // Las mismas frases se muestran y se leen en voz alta.
    const frases = {
        avance: `${territorio.nombre}. Terminó ${encendidos} de ${faroles.length} misiones y tiene ${progreso.estrellas} ${progreso.estrellas === 1 ? 'calcomanía' : 'calcomanías'}.`,
        vecinos: progreso.ayudados.length ? `Ayudó a ${progreso.ayudados.length === 1 ? '1 vecino' : `${progreso.ayudados.length} vecinos`}.` : '',
        dias: dias ? `Esta semana practicó ${dias === 1 ? '1 día' : `${dias} días`}.` : '',
        repaso: repetidas.length ? `Volvió a jugar ${lista(repetidas.map((m) => `"${m.titulo}"`))}${mejoradas.length ? ' y le fue mejor que la primera vez' : ''}.` : '',
        superadas: superadas.length ? `Ahora ya le ${superadas.length === 1 ? 'sale' : 'salen'}: ${lista(superadas)}.` : '',
        sentir: `Al terminar las misiones eligió ${lista(sentir.map((n, i) => (n ? `${CARAS[i]} ${veces(n)}` : '')).filter(Boolean))}.`,
        preguntar: sentir[2] > sentir[0] ? 'Si quiere, pregúntele qué le pareció difícil.' : '',
        cierre: 'Usted no necesita saber inglés, porque él o ella le enseña, y con cinco minutos basta.',
        nota: 'Las calcomanías reconocen el esfuerzo en el cuaderno; no son la nota.',
    };
    const hayCaritas = sentir.some(Boolean);
    const leer = () => {
        if (leyendo) {
            callar();
            setLeyendo(false);
            return;
        }
        const texto = [
            frases.avance,
            frases.vecinos,
            frases.dias,
            ...reconoce.map(([tema, palabras]) => `${tema ? `De ${tema}, ya` : 'Ya'} reconoce ${lista(palabras.map((p) => p.es))}.`),
            frases.repaso,
            frases.superadas,
            practicar.length ? `Para seguir practicando: ${lista(practicar.map((p) => p.es))}.` : 'Por ahora no hay palabras pendientes.',
            hayCaritas ? `Al terminar las misiones dijo que se sintió ${lista(sentir.map((n, i) => (n ? `${NOMBRE_CARA[i]} ${veces(n)}` : '')).filter(Boolean))}.` : '',
            frases.preguntar,
            deLaIdea?.familia ? `Una idea para hacer juntos, si tienen un ratico. ${deLaIdea.familia.idea} ${frases.cierre}` : '',
            frases.nota,
        ]
            .filter(Boolean)
            .join(' ');
        setLeyendo(true);
        decir(texto, cartilla.idiomaHistoria, () => setLeyendo(false));
    };
    const oir = (p) => {
        sonar('toque');
        setLeyendo(false);
        decir(p.en, cartilla.idiomaVoz);
    };
    const ficha = (p) => (_jsxs("li", { children: [_jsx("img", { src: base + p.icono, alt: "", width: "36", height: "36" }), _jsxs("span", { children: [_jsx("strong", { lang: "en", children: p.en }), " ", _jsx("small", { children: p.es })] }), _jsx("button", { type: "button", className: "familia__oir", onClick: () => oir(p), "aria-label": `Oír ${p.en}`, children: "\uD83D\uDD0A" })] }, p.en));
    return (_jsxs("div", { className: "familia", children: [_jsxs("div", { className: "familia__hoja", children: [_jsxs("p", { className: "familia__imprimir-solo", children: [cartilla.titulo, " \u00B7 ", cartilla.materia, ", grado ", cartilla.grado, " \u00B7 ", new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })] }), _jsxs("header", { className: "familia__cabeza", children: [_jsxs("h1", { children: ["Lo que practic\u00F3 en ", cartilla.materia.toLowerCase()] }), _jsx("button", { type: "button", className: "familia__boton", onClick: onVolver, children: "Volver al juego" })] }), ninos.length > 1 && (_jsx("div", { className: "familia__ninos", role: "group", "aria-label": "Ver lo de", children: ninos.map((n) => (_jsxs("button", { type: "button", className: "familia__nino", "aria-pressed": n.id === activo, onClick: () => (callar(), setLeyendo(false), cambiarNino(n.id)), children: [_jsx("img", { src: imagenDe(n.avatar), alt: "", width: "48", height: "48" }), _jsx("span", { children: n.apodo })] }, n.id))) })), hechas.length === 0 ? (_jsx("p", { children: "Todav\u00EDa no hay misiones completas, pero cuando termine la primera, aqu\u00ED ver\u00E1 las palabras que practic\u00F3." })) : (_jsxs(_Fragment, { children: [_jsx("button", { type: "button", className: "familia__boton familia__boton--claro", onClick: leer, "aria-pressed": leyendo, children: leyendo ? '⏹ Detener' : '🔊 Escuchar este resumen' }), _jsxs("p", { children: [frases.avance, " ", frases.vecinos, " ", frases.dias] }), _jsx("h2", { children: "Ya las reconoce" }), reconoce.map(([tema, palabras]) => (_jsxs("section", { children: [tema && _jsxs("h3", { children: ["De ", tema] }), _jsx("ul", { className: "familia__chips", children: palabras.map(ficha) })] }, tema))), (frases.repaso || frases.superadas) && (_jsxs(_Fragment, { children: [_jsx("h2", { children: "Repas\u00F3 por su cuenta" }), _jsxs("p", { children: [frases.repaso, " ", frases.superadas] })] })), _jsx("h2", { children: "Para seguir practicando" }), practicar.length ? (_jsxs(_Fragment, { children: [_jsxs("p", { children: ["Son palabras que todav\u00EDa est\u00E1 aprendiendo. ", _jsx("span", { className: "familia__pantalla-solo", children: "Toque \uD83D\uDD0A para o\u00EDrlas y p\u00EDdale que las repita con usted." })] }), _jsx("ul", { className: "familia__lista", children: practicar.map(ficha) })] })) : (_jsx("p", { children: "Por ahora no hay palabras pendientes." })), hayCaritas && (_jsxs(_Fragment, { children: [_jsx("h2", { children: "C\u00F3mo se sinti\u00F3" }), _jsxs("p", { children: [frases.sentir, " ", frases.preguntar] })] })), deLaIdea?.familia && (_jsxs(_Fragment, { children: [_jsx("h2", { children: "Una idea para hacer juntos, si tienen un ratico" }), _jsxs("p", { children: [deLaIdea.familia.idea, " ", frases.cierre] })] })), _jsx("p", { className: "familia__nota", children: frases.nota }), _jsxs("div", { className: "familia__imprimir-solo", children: [_jsx("p", { children: "Observaciones de la familia:" }), _jsx("div", { className: "familia__renglon" }), _jsx("p", { children: "Observaciones de la docente:" }), _jsx("div", { className: "familia__renglon" })] }), _jsx("button", { type: "button", className: "familia__boton", onClick: () => window.print(), children: "Imprimir" })] })), hayAvanceBorrado() && (_jsx("button", { type: "button", className: "familia__boton familia__boton--claro", onClick: () => (recuperarProgreso(), onVolver()), children: "Recuperar el avance que se borr\u00F3" })), perfiles.length > 0 && (_jsxs("section", { className: "familia__celular", children: [_jsx("h2", { children: "En este celular" }), _jsx("p", { children: "Ni\u00F1os que entraron con su tarjeta: quitar uno lo borra de este celular, pero no de su cuenta del colegio." }), _jsx("ul", { className: "familia__lista-ninos", children: perfiles.map((p) => (_jsxs("li", { children: [_jsx("img", { src: imagenDe(p.avatar), alt: "", width: "40", height: "40" }), _jsxs("span", { children: [p.apodo, " ", _jsx("small", { children: p.grupo })] }), _jsx("button", { type: "button", className: "familia__boton familia__boton--claro", onClick: () => quitar(p.id), children: "Quitar de este celular" })] }, p.id))) }), _jsx("p", { role: "status", children: aviso }), descartando && (_jsx("button", { type: "button", className: "familia__boton familia__boton--peligro", onClick: () => setConfirmarDescarte(true), children: "Quitar y descartar lo pendiente" }))] })), activo === INVITADO && (hechas.length > 0 || progreso.heroe) && (_jsx("button", { type: "button", className: "enlace familia__borrar", onClick: () => setBorrar(true), children: "Empezar de nuevo: borrar el avance de \u00ABSin tarjeta\u00BB" })), _jsx("p", { className: "familia__adultos", children: _jsx("button", { type: "button", className: "enlace", onClick: () => navegar('/adultos'), children: "\u00BFEs docente o directivo? Entrar" }) })] }), confirmarDescarte && descartando && (_jsx("div", { className: "familia__confirmar", role: "alertdialog", "aria-label": "Quitar y descartar lo pendiente", children: _jsxs("div", { children: [_jsxs("p", { children: ["\u00BFQuitar a ", nombreDescartando, " de este celular y descartar lo que no ha subido? Esas misiones no llegar\u00E1n a su cuenta del colegio desde este celular. El avance que ya est\u00E1 en su cuenta no se toca."] }), _jsx("button", { type: "button", className: "familia__boton familia__boton--peligro", onClick: () => (setConfirmarDescarte(false), quitar(descartando, true)), children: "S\u00ED, quitar y descartar" }), _jsx("button", { type: "button", className: "familia__boton familia__boton--claro", onClick: () => setConfirmarDescarte(false), children: "No quitar" })] }) })), borrar && (_jsx("div", { className: "familia__confirmar", role: "alertdialog", "aria-label": "Borrar el avance", children: _jsxs("div", { children: [_jsxs("p", { className: "familia__quien", children: [_jsx("img", { src: imagenDe(progreso.heroe), alt: "", width: "48", height: "48" }), _jsx("strong", { children: "Sin tarjeta" })] }), _jsx("p", { children: "\u00BFBorrar el avance de \u00ABSin tarjeta\u00BB en este dispositivo? Se quitan las calcoman\u00EDas, el \u00E1lbum y lo que lleva puesto el personaje, aunque los ni\u00F1os con tarjeta no se tocan y durante 7 d\u00EDas se puede recuperar desde esta misma pantalla." }), _jsx(BotonSostenido, { ms: MS_BORRAR, className: "familia__boton familia__boton--peligro", onListo: onBorrar, children: "Borrar (mantenga presionado 2 segundos)" }), _jsx("button", { type: "button", className: "familia__boton familia__boton--claro", onClick: () => setBorrar(false), children: "No borrar" })] }) }))] }));
}
