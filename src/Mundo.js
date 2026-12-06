import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Mundo explorable de un territorio, visto desde arriba. El niño mueve al guía con
// el dedo en cualquier dirección, habla con los personajes, atrapa luciérnagas y
// decide a qué misión entrar. Los habitantes le piden palabras perdidas, los animales
// le regalan otras para su álbum. El guía va por los caminos: al tocar, busca la ruta
// (src/rutas.ts) y la recorre acelerando y frenando; el agua, el bosque y las casas no se atraviesan.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { agregarAlAlbum, fijarDestino, fijarEncargo, marcarAyudado, marcarVista, useProgreso } from './progreso';
import { Album } from './Album';
import { Cinematica } from './Cinematica';
import { Vestidor } from './Vestidor';
import { Figura, accesoriosPuestos } from './Figura';
import { decirAyuda } from './juegos/ayuda';
import { MiniMapa } from './MiniMapa';
import { Calcomania } from './Calcomania';
import { atenuarAmbiente, callar, decir, iniciarAmbiente, pararAmbiente, sonar } from './audio';
import { Dialogo } from './Dialogo';
import { Caminos } from './rutas';
// Más pausado tras las pruebas de noviembre: se movía muy rápido y era muy sensible al dedo.
const VELOCIDAD = 280; // px por segundo
// Andar: arranca y frena suave, y el trote sigue a la velocidad.
const ACELERACION = 900; // px/s²
const FRENADO = 700; // px/s²: desde la velocidad máxima frena en unos 56 px
const TROTE = 1.2; // en viajes largos, tras un segundo andando, va así de más rápido
const ZANCADA = 150; // px que avanza en cada saltito del trote
const ANTICIPACION = 0.08; // s que se agacha antes de arrancar desde quieto
// Con el dedo apoyado y moviéndose, la ruta se recalcula como mucho cada tanto.
const MS_ENTRE_RUTAS = 220;
const MS_DEDO_QUIETO = 650; // un toque más largo que esto, con el dedo quieto, también es "sígueme"
// Un toque más lejos que esto de cualquier camino (bosque cerrado) no mueve al guía: duda.
const LEJOS_DEL_CAMINO = 220;
// Px que debe moverse el dedo apoyado para contar como arrastre (un niño no toca quieto).
const UMBRAL_ARRASTRE = 28;
const RADIO_TOQUE_LUCIERNAGA = 70;
// Puntitos de la ruta, que se apagan al pasar.
const RASTROS = 30;
const SEPARACION_RASTRO = 46;
const RUTA_LARGA = 380; // px: desde aquí se dibujan los puntitos
// Idea anotada, pendiente de Manuel: si el destino queda muy lejos, viaje rápido con Lumi desde
// el mini mapa, solo a lugares ya encendidos (docs/referencias/juegos.md, M7). Por ahora se camina.
const RADIO_CERCA = 110;
// Cubre las luciérnagas que quedan hasta ~97 px del camino: se atrapan al pasar caminando.
const RADIO_LUCIERNAGA = 100;
// Cámara: sigue al guía con retraso y con una zona libre, para que sea el guía
// (y no solo el fondo) lo que se ve moverse por la pantalla.
const CAMARA_RAPIDEZ = 2.6; // rigidez del resorte: arranca despacio y alcanza al guía después
const CAMARA_ZONA = 0.08; // fracción del ancho en que el guía se mueve sin que la cámara lo siga
const CAMARA_BORDE = 0.24; // el guía nunca queda más cerca que esto del borde
const CAMARA_PIES = 0.58; // altura de la pantalla en que descansa el guía (su cuerpo queda encima)
const CAMARA_ADELANTE = 0.12; // fracción de la pantalla que la cámara se adelanta hacia donde va
// El mundo se ajusta al tamaño de la pantalla: en celular se ve el claro con sus caminos
// y en pantallas grandes sigue habiendo algo que explorar.
const LADO_DE_REFERENCIA = 1000;
const ESCALA_MINIMA = 0.75;
const ESCALA_MAXIMA = 2;
const CHISPAS = 14;
const MS_ENTRE_CHISPAS = 55;
// Penumbra: se dibuja a baja resolución y se estira; solo cambia al encender una zona.
const REDUCCION_PENUMBRA = 4;
// Animales: a qué distancia saludan y cada cuánto pueden repetir su palabra.
const RADIO_SALUDO = 78;
const MS_ENTRE_SALUDOS = 9000;
// Copas de primer plano: se mueven más que el suelo.
const PARALAJE_FRENTE = 1.25;
const SEPARACION_TOMAS = 96;
// Solo se dibuja lo que está cerca de la pantalla: el mundo es grande y los celulares, modestos.
const CUADRO_VISTA = 300;
const MARGEN_VISTA = 420;
const MS_ENCENDER = 1600;
const sinMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Se conservan mientras la app está abierta para volver al mismo punto tras una misión.
let ultimaPosicion = null;
let luzAnterior = 0;
// Cuánto ha crecido la luz de cada zona (0 a 1), para no repetir el encendido al volver.
const brilloZona = new Map();
// Misiones cuyo color ya se destapó con su animación: al volver no se repite.
const pintadas = new Set();
const atrapadas = new Set();
const saludadas = new Map();
let cargaGuardada = null;
/** Devuelve el mundo a su estado inicial cuando el niño empieza de nuevo. */
export function olvidarMundo() {
    ultimaPosicion = null;
    luzAnterior = 0;
    brilloZona.clear();
    pintadas.clear();
    atrapadas.clear();
    saludadas.clear();
    cargaGuardada = null;
}
/** Rejilla por la que se camina; si el paquete no la trae, todo menos el agua. */
function rejillaDe(mundo) {
    if (mundo.caminable)
        return mundo.caminable;
    const filas = mundo.agua.map((fila) => {
        const tramos = [];
        let actual = '1';
        let largo = 0;
        for (const c of fila) {
            if (c === actual)
                largo++;
            else {
                tramos.push(largo);
                actual = c;
                largo = 1;
            }
        }
        tramos.push(largo);
        return tramos.join(',');
    });
    return { celda: mundo.celda, ancho: mundo.agua[0]?.length ?? 0, alto: mundo.agua.length, filas };
}
/** Lo que no se puede pisar aunque esté sobre el camino: troncos y las cosas de la aldea. */
/** Lo que no se puede pisar: troncos, las cosas de la aldea y los atajos que aún no se abren. */
function obstaculos(mundo, abiertos) {
    return [
        ...mundo.arboles.map((a) => ({ x: a.x, y: a.y - 6, r: 14 * a.escala + 8 })),
        ...mundo.objetos.filter((o) => o.choque > 0).map((o) => ({ x: o.x, y: o.y - o.choque * 0.45, r: o.choque })),
        ...(mundo.atajos ?? []).filter((a) => !abiertos.includes(a.zona)).flatMap((a) => a.bloqueos),
    ];
}
// Se arma una vez por mundo (y por atajos abiertos) y se conserva al volver de una misión.
const caminosGuardados = new WeakMap();
function caminosDe(mundo, abiertos) {
    let porAtajos = caminosGuardados.get(mundo);
    if (!porAtajos)
        caminosGuardados.set(mundo, (porAtajos = new Map()));
    const clave = abiertos.join('|');
    let c = porAtajos.get(clave);
    if (!c) {
        c = new Caminos(rejillaDe(mundo), obstaculos(mundo, abiertos), mundo.inicio);
        porAtajos.set(clave, c);
    }
    return c;
}
/** Colores de camino por los que pasa una ruta, en orden ("azul", luego "amarillo"). */
function coloresDeRuta(mundo, ruta, abiertos) {
    const tramos = (mundo.tramos ?? []).filter((t) => !t.zona || abiertos.includes(t.zona));
    if (!tramos.length)
        return [];
    const cerca = (x, y) => {
        let mejor = null;
        let menor = 95;
        for (const t of tramos)
            for (let k = 0; k < t.puntos.length - 1; k++) {
                const [ax, ay] = t.puntos[k];
                const [bx, by] = t.puntos[k + 1];
                const dx = bx - ax;
                const dy = by - ay;
                const u = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
                const d = Math.hypot(x - ax - u * dx, y - ay - u * dy);
                if (d < menor) {
                    menor = d;
                    mejor = t;
                }
            }
        return mejor;
    };
    // Se mira la ruta cada 40 px; un color cuenta si se recorre un buen trecho (no al cruzarlo).
    const vistos = [];
    for (let k = 0; k < ruta.length - 1; k++) {
        const a = ruta[k];
        const b = ruta[k + 1];
        const pasos = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.y - a.y) / 40));
        for (let i = 0; i < pasos; i++) {
            const t = cerca(a.x + ((b.x - a.x) * i) / pasos, a.y + ((b.y - a.y) * i) / pasos);
            if (!t)
                continue;
            const ultimo = vistos[vistos.length - 1];
            if (ultimo?.nombre === t.nombre)
                ultimo.largo++;
            else
                vistos.push({ nombre: t.nombre, color: t.color, largo: 1 });
        }
    }
    const largos = vistos.filter((v) => v.largo >= 3);
    return largos.filter((v, i) => i === 0 || largos[i - 1].nombre !== v.nombre).map(({ nombre, color }) => ({ nombre, color }));
}
function fraseDeColores(colores) {
    const n = colores.map((c) => c.nombre);
    if (n.length === 1)
        return `Sigue el camino ${n[0]}.`;
    if (n.length === 2)
        return `Sigue el camino ${n[0]} y después el ${n[1]}.`;
    return `Sigue el camino ${n.slice(0, -1).join(', luego el ')} y después el ${n[n.length - 1]}.`;
}
/** Largo que queda desde cada punto de la ruta hasta el final. */
function largosHastaElFinal(ruta) {
    const resto = new Float32Array(ruta.length);
    for (let k = ruta.length - 2; k >= 0; k--)
        resto[k] = resto[k + 1] + Math.hypot(ruta[k + 1].x - ruta[k].x, ruta[k + 1].y - ruta[k].y);
    return resto;
}
export function Mundo({ territorio, heroe, estelas, accesorios, cinematicas, ayudas, base, vozIngles, vozEspanol, onEntrar, onPasarPagina }) {
    const progreso = useProgreso();
    const { misiones, puerta, mundo, personajes, escenas } = territorio;
    const marco = useRef(null);
    const suelo = useRef(null);
    const guia = useRef(null);
    const meta = useRef(null);
    const chispas = useRef(null);
    const brujula = useRef(null);
    const penumbra = useRef(null);
    const arboles = useRef([]);
    const criaturas = useRef([]);
    const ondas = useRef(null);
    const frente = useRef(null);
    const rastro = useRef(null);
    const imagenGuia = useRef(null);
    const [tam, setTam] = useState({ ancho: 390, alto: 0 });
    const [cerca, setCerca] = useState(null);
    const [charla, setCharla] = useState(null);
    const [, repintar] = useState(0);
    const [destello, setDestello] = useState(null);
    const [panel, setPanel] = useState(null);
    // Recuerdo que se está volviendo a ver, y el que se intentó ver y no cargó (sin red).
    const [cine, setCine] = useState(null);
    const [sinVideo, setSinVideo] = useState(null);
    const recuerdos = Object.entries(cinematicas)
        .filter(([, c]) => progreso.vistas.includes(c.vista))
        .map(([id, c]) => ({ id, titulo: c.titulo ?? '', poster: c.poster }));
    const [ventana, setVentana] = useState(() => {
        const x = ultimaPosicion?.x ?? mundo.inicio.x;
        const y = ultimaPosicion?.y ?? mundo.inicio.y;
        return { x0: x - 1500, y0: y - 1500, x1: x + 1500, y1: y + 1500 };
    });
    const enVista = (x, y) => x > ventana.x0 && x < ventana.x1 && y > ventana.y0 && y < ventana.y1;
    const despierta = (m) => (!m.requiere || Boolean(progreso.misiones[m.requiere])) && (!m.requiereAlguna || m.requiereAlguna.some((id) => progreso.misiones[id]));
    // Palabra que el niño lleva de vuelta a un habitante.
    const [carga, setCarga] = useState(cargaGuardada);
    const ponerCarga = (p) => {
        cargaGuardada = p;
        setCarga(p);
    };
    const estela = estelas.find((e) => e.id === progreso.estela && progreso.estrellas >= e.estrellas) ?? estelas[0];
    // Lo que lleva puesto (solo piezas que ya se abrieron) y si hay alguna abierta sin desenvolver.
    const puestos = accesoriosPuestos(accesorios, progreso.accesorios, progreso.estrellas);
    const hayPiezaNueva = accesorios.some((a) => progreso.estrellas >= a.estrellas && !progreso.accesoriosVistos?.includes(a.id));
    const vecinoActivo = mundo.habitantes.find((h) => h.id === progreso.encargo && h.encargo && !progreso.ayudados.includes(h.id));
    const hechas = misiones.filter((m) => progreso.misiones[m.id]).length;
    const luz = misiones.length ? hechas / misiones.length : 0;
    const modo = territorio.idiomaPorAvance[Math.min(hechas, territorio.idiomaPorAvance.length - 1)];
    // El puente se abre con la luz, no con estrellas: cuando brillan todos los faroles.
    const faroles = misiones.filter((m) => !m.opcional);
    const farolesEncendidos = faroles.filter((m) => progreso.misiones[m.id]).length;
    const puertaAbierta = faroles.length > 0 && farolesEncendidos === faroles.length;
    // Zonas que ya se ven iluminadas: las fijas del mapa y las misiones cuya luz ya se mostró.
    const [encendidas, setEncendidas] = useState(() => misiones.filter((m) => brilloZona.has(m.id)).map((m) => m.id));
    const luces = useMemo(() => [
        ...mundo.luces.map((l, i) => ({ id: `fija-${i}`, ...l })),
        ...misiones.filter((m) => encendidas.includes(m.id)).map((m) => ({ id: m.id, x: m.x, y: m.y, radio: mundo.radioLuzMision })),
        ...(puertaAbierta ? [{ id: 'puente', x: puerta.x, y: puerta.y, radio: mundo.radioLuzMision }] : []),
    ], [mundo, misiones, encendidas, puertaAbierta, puerta]);
    // La página se termina de colorear cuando están todas las misiones que abren la puerta.
    const todoPintado = faroles.length > 0 && faroles.every((m) => encendidas.includes(m.id));
    const pintada = (zona) => !zona || encendidas.includes(zona);
    useEffect(() => {
        const t = window.setTimeout(() => encendidas.forEach((id) => pintadas.add(id)), 2600);
        return () => clearTimeout(t);
    }, [encendidas]);
    // Aviso de qué color de camino seguir hasta el destino elegido.
    const [aviso, setAviso] = useState(null);
    useEffect(() => {
        if (!aviso)
            return;
        const t = window.setTimeout(() => setAviso(null), 7000);
        return () => clearTimeout(t);
    }, [aviso]);
    const conLuz = (x, y) => luces.some((l) => Math.hypot(l.x - x, l.y - y) < l.radio * 0.9);
    const cosas = useMemo(() => [
        ...mundo.habitantes.map((h, i) => ({ id: h.id, tipo: 'habitante', indice: i, x: h.x, y: h.y })),
        ...misiones.map((m, i) => ({ id: m.id, tipo: 'mision', indice: i, x: m.x, y: m.y })),
        { id: 'puente', tipo: 'puente', indice: 0, x: puerta.x, y: puerta.y },
        // Las palabras entre las que hay que escoger la que pidió el habitante.
        ...(vecinoActivo?.encargo?.opciones ?? []).map((_, i, todas) => ({
            id: `toma-${i}`,
            tipo: 'toma',
            indice: i,
            x: vecinoActivo.encargo.x + (i - (todas.length - 1) / 2) * SEPARACION_TOMAS,
            y: vecinoActivo.encargo.y,
        })),
    ], [mundo.habitantes, misiones, puerta, vecinoActivo]);
    // A dónde apunta la brújula: primero el encargo en curso, si no la misión elegida.
    const rumbo = vecinoActivo
        ? carga
            ? { x: vecinoActivo.x, y: vecinoActivo.y }
            : { x: vecinoActivo.encargo.x, y: vecinoActivo.encargo.y }
        : (cosas.find((c) => c.id === progreso.destino) ?? null);
    const palabrasDelMundo = useMemo(() => {
        const todas = new Set();
        misiones.forEach((m) => m.palabras.forEach((p) => todas.add(p.en)));
        mundo.criaturas.forEach((c) => c.palabra && todas.add(c.palabra.en));
        mundo.habitantes.forEach((h) => h.encargo && todas.add(h.encargo.pide.en));
        return todas.size;
    }, [misiones, mundo]);
    const palabras = useMemo(() => misiones.flatMap((m) => m.palabras), [misiones]);
    // Estado del movimiento: vive fuera de React para no repintar en cada cuadro.
    const mov = useRef({
        x: ultimaPosicion?.x ?? mundo.inicio.x,
        y: ultimaPosicion?.y ?? mundo.inicio.y,
        // Ruta que está recorriendo, el punto al que va ahora y cuánto le queda desde cada punto.
        ruta: null,
        tramo: 0,
        resto: new Float32Array(0),
        avance: 0,
        rapidez: 0,
        arranque: 0,
        // Segundos que lleva andando sin parar: en viajes largos, pasado un segundo, trota.
        andando: 0,
        rumbo: { x: 1, y: 0 },
        mira: 1, // 1 a la derecha, -1 a la izquierda
        // Distancia recorrida en la ruta a la que se apaga cada puntito, y el siguiente por apagar.
        marcas: [],
        marca: 0,
        rutaEn: 0,
        pendiente: null,
        // Dedo apoyado, en coordenadas de pantalla: mientras siga ahí, el guía lo persigue.
        dedo: null,
        destinoDedo: null,
        dedoEn: 0,
        arrastra: false,
        // Si el dedo apoyado puede volverse "sígueme": no cuando tocó una luciérnaga o el guía dudó.
        sigue: false,
        camara: { x: 0, y: 0 },
        camaraVel: { x: 0, y: 0 },
        escala: 1,
        camaraLista: false,
        teclas: new Set(),
        pausa: false,
    });
    const vivo = useRef({ cosas, cerca, tam, palabras, rumbo, colores: estela.colores });
    vivo.current = { cosas, cerca, tam, palabras, rumbo, colores: estela.colores };
    const enPausa = charla !== null || panel !== null;
    useEffect(() => {
        mov.current.pausa = enPausa;
        if (enPausa)
            mov.current.dedo = null;
    }, [enPausa]);
    useLayoutEffect(() => {
        const el = marco.current;
        if (!el)
            return;
        const medir = () => setTam({ ancho: el.clientWidth, alto: el.clientHeight });
        medir();
        const obs = new ResizeObserver(medir);
        obs.observe(el);
        return () => obs.disconnect();
    }, []);
    // Por dónde se camina: se arma una vez por mundo y solo se consulta al tocar.
    // Los atajos se abren cuando su misión ya se coloreó en la página.
    const clave = (mundo.atajos ?? []).filter((a) => encendidas.includes(a.zona)).map((a) => a.zona).join('|');
    const abiertos = useMemo(() => (clave ? clave.split('|') : []), [clave]);
    const caminos = useMemo(() => caminosDe(mundo, abiertos), [mundo, abiertos]);
    const caminosRef = useRef(caminos);
    caminosRef.current = caminos;
    // Búsquedas de ensayo cuando el navegador queda libre, fuera del render.
    useEffect(() => {
        if ('requestIdleCallback' in window) {
            const id = window.requestIdleCallback(() => caminos.calentar(), { timeout: 2000 });
            return () => window.cancelIdleCallback(id);
        }
        const id = setTimeout(() => caminos.calentar(), 400);
        return () => clearTimeout(id);
    }, [caminos]);
    const apagarRastro = () => {
        const m = mov.current;
        const puntos = rastro.current?.children;
        if (puntos)
            for (let k = m.marca; k < m.marcas.length; k++)
                puntos[k].dataset.ver = 'no';
        m.marcas = [];
        m.marca = 0;
    };
    /** Deja de andar donde está. */
    const detener = () => {
        const m = mov.current;
        m.ruta = null;
        m.pendiente = null;
        m.rapidez = 0;
        apagarRastro();
    };
    /** Busca la ruta hasta un punto (o hasta lo caminable más cercano) y empieza a recorrerla. */
    // `arrastre`: la ruta se recalcula porque el dedo se mueve; ni rebote del aro ni puntitos,
    // que parpadearían en cada recálculo.
    const irA = (destino, pendiente, arrastre = false) => {
        const m = mov.current;
        m.rutaEn = performance.now();
        const ruta = caminos.ruta({ x: m.x, y: m.y }, destino);
        apagarRastro();
        if (!ruta || ruta.length < 2) {
            m.ruta = null;
            m.pendiente = null;
            return null;
        }
        m.pendiente = pendiente;
        m.ruta = ruta;
        m.tramo = 1;
        m.resto = largosHastaElFinal(ruta);
        m.avance = 0;
        if (m.rapidez < 30)
            m.andando = 0;
        // Desde quieto, se agacha un instante antes de salir (anticipación).
        if (m.rapidez < 30 && !sinMovimiento() && m.resto[0] > 60) {
            m.arranque = ANTICIPACION;
            imagenGuia.current?.animate([{ transform: 'none' }, { transform: 'translateY(3px) scale(1.09, 0.88)' }, { transform: 'none' }], { duration: 170, easing: 'ease-out' });
        }
        // El aro aparece con un rebote en el destino nuevo.
        if (arrastre)
            return ruta;
        if (!pendiente && !sinMovimiento() && meta.current) {
            meta.current.animate([{ scale: '0.3' }, { scale: '1.2' }, { scale: '1' }], { duration: 280, easing: 'ease-out' });
        }
        // Puntitos sobre la ruta en los viajes largos, que se apagan cuando el guía pasa.
        const puntos = rastro.current?.children;
        const total = m.resto[0];
        if (!puntos || total < RUTA_LARGA)
            return ruta;
        let k = 0;
        let recorrido = 0;
        for (let t = 1; t < ruta.length && k < RASTROS; t++) {
            const a = ruta[t - 1];
            const b = ruta[t];
            const largo = Math.hypot(b.x - a.x, b.y - a.y);
            for (let s = Math.ceil((recorrido + 1) / SEPARACION_RASTRO) * SEPARACION_RASTRO; s < recorrido + largo && k < RASTROS; s += SEPARACION_RASTRO) {
                if (s < 50 || s > total - 36)
                    continue;
                const f = (s - recorrido) / largo;
                const el = puntos[k];
                el.style.transform = `translate3d(${a.x + (b.x - a.x) * f}px, ${a.y + (b.y - a.y) * f}px, 0)`;
                el.dataset.ver = 'si';
                m.marcas.push(s);
                k++;
            }
            recorrido += largo;
        }
        return ruta;
    };
    const irARef = useRef(irA);
    irARef.current = irA;
    const detenerRef = useRef(detener);
    detenerRef.current = detener;
    const abrir = (cosa) => {
        sonar('toque');
        detener();
        if (cosa.tipo === 'toma') {
            const palabra = vecinoActivo?.encargo?.opciones[cosa.indice];
            if (!palabra)
                return;
            sonar('acierto');
            ponerCarga(palabra);
            window.setTimeout(() => decir(palabra.en, vozIngles), 200);
        }
        else if (cosa.tipo === 'habitante') {
            const h = mundo.habitantes[cosa.indice];
            const e = h.encargo;
            const decirPedido = () => e && decir(e.pide.en, vozIngles);
            const contar = (id, alCerrar) => setCharla({ lineas: escenas[id].lineas, luego: escenas[id].luego, alCerrar });
            if (!e)
                contar(h.escena);
            else if (progreso.ayudados.includes(h.id))
                contar(e.escenaListo);
            else if (carga && progreso.encargo === h.id) {
                if (carga.en === e.pide.en) {
                    // La palabra vuelve a su dueño: recupera el color y queda en el álbum.
                    sonar('fiesta');
                    marcarAyudado(h.id);
                    agregarAlAlbum(e.pide);
                    ponerCarga(null);
                    contar(e.escenaGracias, decirPedido);
                }
                else {
                    sonar('intenta');
                    ponerCarga(null);
                    contar(e.escenaOtra, decirPedido);
                }
            }
            else {
                contar(e.escenaPide, () => {
                    ponerCarga(null);
                    fijarEncargo(h.id);
                    decirPedido();
                });
            }
        }
        else if (cosa.tipo === 'mision' && !despierta(misiones[cosa.indice])) {
            setCharla({ lineas: (escenas[misiones[cosa.indice].escenaDormida ?? 'dormida'] ?? escenas.dormida).lineas });
        }
        else if (cosa.tipo === 'mision') {
            const indice = cosa.indice;
            setCharla({
                lineas: misiones[indice].antes,
                alCerrar: () => {
                    if (progreso.destino === misiones[indice].id)
                        fijarDestino(undefined);
                    onEntrar(indice);
                },
            });
        }
        else {
            if (puertaAbierta)
                sonar('fiesta');
            const escena = escenas[puertaAbierta ? puerta.escenaAbierta : puerta.escenaCerrada];
            setCharla({ lineas: escena.lineas, luego: escena.luego, alCerrar: puertaAbierta ? onPasarPagina : undefined });
        }
    };
    const abrirRef = useRef(abrir);
    abrirRef.current = abrir;
    // Historia: la introducción la primera vez; un comentario al volver con más luz.
    useEffect(() => {
        if (!progreso.vistas.includes('intro')) {
            marcarVista('intro');
            setCharla({ lineas: escenas.intro.lineas, luego: escenas.intro.luego });
            return;
        }
        // Página nueva (periodos 2 a 4): la primera vez, Goma y el guía la presentan.
        if (escenas.bienvenida && !progreso.vistas.includes(`bienvenida-${territorio.id}`)) {
            marcarVista(`bienvenida-${territorio.id}`);
            setCharla({ lineas: escenas.bienvenida.lineas });
            return;
        }
        if (luz <= luzAnterior)
            return;
        const t = window.setTimeout(() => {
            sonar('estrella');
            luzAnterior = luz;
            const ahora = misiones.filter((m) => progreso.misiones[m.id]).map((m) => m.id);
            // Si la misión nueva abrió un atajo, Goma lo cuenta; si no, el comentario de siempre.
            const abreAtajo = (mundo.atajos ?? []).some((a) => ahora.includes(a.zona) && !encendidas.includes(a.zona));
            setEncendidas(ahora);
            if (hechas < misiones.length)
                setCharla({ lineas: (abreAtajo && escenas.atajo ? escenas.atajo : escenas.despues).lineas });
        }, 800);
        return () => clearTimeout(t);
        // Solo al montar: decide con qué recibe el mundo al niño.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    // Sonido de ambiente del territorio; se atenúa mientras alguien habla.
    useEffect(() => {
        if (mundo.ambiente)
            iniciarAmbiente(mundo.ambiente);
        return pararAmbiente;
    }, [mundo.ambiente]);
    useEffect(() => atenuarAmbiente(charla !== null || cine !== null), [charla, cine]);
    // Penumbra con un hueco de luz por zona encendida; las nuevas crecen poco a poco.
    useEffect(() => {
        const lienzo = penumbra.current;
        const tinta = lienzo?.getContext('2d');
        if (!lienzo || !tinta)
            return;
        const quieto = sinMovimiento();
        let cuadro = 0;
        let antes = performance.now();
        const pintar = (ahora) => {
            const avance = (ahora - antes) / MS_ENCENDER;
            antes = ahora;
            let falta = false;
            tinta.globalCompositeOperation = 'source-over';
            tinta.clearRect(0, 0, lienzo.width, lienzo.height);
            tinta.fillStyle = mundo.colorPenumbra;
            tinta.fillRect(0, 0, lienzo.width, lienzo.height);
            tinta.globalCompositeOperation = 'destination-out';
            for (const l of luces) {
                const fija = l.id.startsWith('fija-');
                const brillo = fija || quieto ? 1 : Math.min(1, (brilloZona.get(l.id) ?? 0) + avance);
                if (!fija)
                    brilloZona.set(l.id, brillo);
                if (brillo < 1)
                    falta = true;
                const suave = 1 - (1 - brillo) ** 3;
                const x = l.x / REDUCCION_PENUMBRA;
                const y = l.y / REDUCCION_PENUMBRA;
                const r = (l.radio * (0.25 + 0.75 * suave)) / REDUCCION_PENUMBRA;
                const luzZona = tinta.createRadialGradient(x, y, r * 0.45, x, y, r);
                luzZona.addColorStop(0, `rgb(0 0 0 / ${suave})`);
                luzZona.addColorStop(1, 'rgb(0 0 0 / 0)');
                tinta.fillStyle = luzZona;
                tinta.fillRect(x - r, y - r, r * 2, r * 2);
            }
            if (falta)
                cuadro = requestAnimationFrame(pintar);
        };
        cuadro = requestAnimationFrame(pintar);
        return () => cancelAnimationFrame(cuadro);
    }, [luces, tam.alto, mundo.colorPenumbra]);
    // Bucle de movimiento.
    useEffect(() => {
        if (!tam.alto)
            return;
        const m = mov.current;
        let cuadro = 0;
        let antes = performance.now();
        let andaba = false;
        let inclinacion = 0;
        let esperaChispa = 0;
        let turnoChispa = 0;
        let cuadroVista = '';
        let fase = 0;
        const quieto = sinMovimiento();
        const huida = mundo.criaturas.map(() => ({ x: 0, y: 0 }));
        const dentroX = (x) => Math.max(50, Math.min(mundo.ancho - 50, x));
        const dentroY = (y) => Math.max(110, Math.min(mundo.alto - 20, y));
        const libre = (x, y) => caminosRef.current.libre(x, y);
        const atrapar = (i) => {
            if (atrapadas.has(i))
                return;
            const l = mundo.luciernagas[i];
            const palabras = vivo.current.palabras;
            atrapadas.add(i);
            const palabra = palabras[(i * 7 + 3) % palabras.length];
            agregarAlAlbum(palabra);
            sonar('estrella');
            window.setTimeout(() => decir(palabra.en, vozIngles), 250);
            setDestello({ palabra, x: l.x, y: l.y, n: i });
            repintar((n) => n + 1);
        };
        // Al terminar la ruta: se asienta y abre lo que el niño había tocado.
        const llegar = () => {
            const pendiente = m.pendiente;
            m.ruta = null;
            m.rapidez = 0;
            m.pendiente = null;
            if (!quieto) {
                imagenGuia.current?.animate([{ transform: 'translateY(2px) scale(1.1, 0.88)' }, { transform: 'translateY(-2px) scale(0.97, 1.04)' }, { transform: 'none' }], { duration: 300, easing: 'ease-out' });
            }
            if (pendiente?.startsWith('luz-'))
                atrapar(Number(pendiente.slice(4)));
            else if (pendiente) {
                const tocada = vivo.current.cosas.find((c) => c.id === pendiente);
                if (tocada)
                    abrirRef.current(tocada);
            }
        };
        // Con teclado (computador): se mueve libre, pero solo por donde se puede pisar.
        const deslizar = (dx, dy) => {
            let nx = dentroX(m.x + dx);
            let ny = dentroY(m.y + dy);
            if (!libre(nx, ny) && libre(m.x, m.y)) {
                // Se desliza por el borde en vez de frenar en seco.
                const lado = [
                    [nx, m.y],
                    [m.x, ny],
                    [m.x - dy, m.y + dx],
                    [m.x + dy, m.y - dx],
                ].find(([x, y]) => libre(dentroX(x), dentroY(y)));
                nx = lado ? dentroX(lado[0]) : m.x;
                ny = lado ? dentroY(lado[1]) : m.y;
            }
            m.x = nx;
            m.y = ny;
        };
        const paso = (ahora) => {
            const dt = Math.min(0.05, (ahora - antes) / 1000);
            antes = ahora;
            const { cosas, tam } = vivo.current;
            const escala = Math.max(ESCALA_MINIMA, Math.min(ESCALA_MAXIMA, Math.max(tam.ancho, tam.alto) / LADO_DE_REFERENCIA));
            const vista = { x: tam.ancho / escala, y: tam.alto / escala };
            m.escala = escala;
            let dx = 0;
            let dy = 0;
            if (!m.pausa) {
                const x0 = m.x;
                const y0 = m.y;
                // Dedo apoyado que se mueve (o que queda quieto mientras la cámara avanza): nueva ruta,
                // pero no en cada cuadro.
                // Una ruta hacia algo tocado (con `pendiente`) solo la reemplaza un arrastre de verdad.
                const sigueDedo = m.dedo && (m.arrastra || (m.sigue && !m.pendiente && ahora - m.dedoEn > MS_DEDO_QUIETO));
                if (sigueDedo && m.dedo && ahora - m.rutaEn > MS_ENTRE_RUTAS) {
                    const bajo = { x: m.dedo.x / escala + m.camara.x, y: m.dedo.y / escala + m.camara.y };
                    const d = m.destinoDedo;
                    if (!d || Math.hypot(bajo.x - d.x, bajo.y - d.y) > caminosRef.current.celda * 1.5) {
                        m.destinoDedo = bajo;
                        irARef.current(bajo, null, m.arrastra);
                    }
                }
                const t = m.teclas;
                const tx = (t.has('arrowright') || t.has('d') ? 1 : 0) - (t.has('arrowleft') || t.has('a') ? 1 : 0);
                const ty = (t.has('arrowdown') || t.has('s') ? 1 : 0) - (t.has('arrowup') || t.has('w') ? 1 : 0);
                if (tx || ty) {
                    if (m.ruta)
                        detenerRef.current();
                    const largo = Math.hypot(tx, ty);
                    m.rumbo = { x: tx / largo, y: ty / largo };
                    m.rapidez = Math.min(VELOCIDAD, m.rapidez + ACELERACION * dt);
                    deslizar(m.rumbo.x * m.rapidez * dt, m.rumbo.y * m.rapidez * dt);
                }
                else if (m.ruta) {
                    if (m.arranque > 0)
                        m.arranque -= dt;
                    else {
                        // Acelera hasta la velocidad de paseo y frena a tiempo para llegar sin pasarse.
                        const ruta = m.ruta;
                        const sig = ruta[m.tramo];
                        const queda = Math.hypot(sig.x - m.x, sig.y - m.y) + m.resto[m.tramo];
                        m.andando += dt;
                        const crucero = m.andando > 1 && queda > 450 ? VELOCIDAD * TROTE : VELOCIDAD;
                        const tope = Math.min(crucero, Math.sqrt(2 * FRENADO * queda) + 30);
                        m.rapidez = Math.min(tope, m.rapidez + ACELERACION * dt);
                        let falta = m.rapidez * dt;
                        while (falta > 0 && m.tramo < ruta.length) {
                            const q = ruta[m.tramo];
                            const ex = q.x - m.x;
                            const ey = q.y - m.y;
                            const d = Math.hypot(ex, ey);
                            if (d <= falta) {
                                m.x = q.x;
                                m.y = q.y;
                                falta -= d;
                                m.avance += d;
                                m.tramo++;
                            }
                            else {
                                m.x += (ex / d) * falta;
                                m.y += (ey / d) * falta;
                                m.avance += falta;
                                falta = 0;
                            }
                        }
                        // Los puntitos que ya pisó se apagan.
                        const puntos = rastro.current?.children;
                        while (puntos && m.marca < m.marcas.length && m.avance >= m.marcas[m.marca] - 14) {
                            puntos[m.marca].dataset.ver = 'no';
                            m.marca++;
                        }
                        if (m.tramo >= ruta.length)
                            llegar();
                    }
                }
                else if (m.rapidez > 0) {
                    // Soltó las teclas: frena en unos pasos.
                    m.rapidez = Math.max(0, m.rapidez - FRENADO * 1.6 * dt);
                    deslizar(m.rumbo.x * m.rapidez * dt, m.rumbo.y * m.rapidez * dt);
                }
                dx = m.x - x0;
                dy = m.y - y0;
                // Mira hacia donde va: el rumbo gira suave y el cambio de lado tiene un margen,
                // para que no parpadee en las curvas casi verticales.
                const mueve = Math.hypot(dx, dy);
                if (mueve > 0.05) {
                    const k = 1 - Math.exp(-14 * dt);
                    const rx = m.rumbo.x + (dx / mueve - m.rumbo.x) * k;
                    const ry = m.rumbo.y + (dy / mueve - m.rumbo.y) * k;
                    const lr = Math.hypot(rx, ry) || 1;
                    m.rumbo = { x: rx / lr, y: ry / lr };
                    if (m.rumbo.x > 0.25)
                        m.mira = 1;
                    else if (m.rumbo.x < -0.25)
                        m.mira = -1;
                }
                ultimaPosicion = { x: m.x, y: m.y };
                // Luciérnagas: al tocarlas dicen una palabra.
                mundo.luciernagas.forEach((l, i) => {
                    if (!atrapadas.has(i) && Math.hypot(l.x - m.x, l.y - m.y) < RADIO_LUCIERNAGA)
                        atrapar(i);
                });
                // Qué hay cerca para hablar o entrar.
                let masCerca = null;
                let menor = RADIO_CERCA;
                for (const c of cosas) {
                    const d = Math.hypot(c.x - m.x, c.y - m.y);
                    if (d < menor) {
                        menor = d;
                        masCerca = c.id;
                    }
                }
                if (masCerca !== vivo.current.cerca)
                    setCerca(masCerca);
                // Lo que el niño tocó se abre al llegar, aunque haya otra cosa un poco más cerca.
                const tocada = m.pendiente ? cosas.find((c) => c.id === m.pendiente) : undefined;
                if (tocada && Math.hypot(tocada.x - m.x, tocada.y - m.y) < 85)
                    abrirRef.current(tocada);
            }
            // Cámara con retraso y zona libre, en las dos direcciones.
            const pies = { x: 0.5, y: CAMARA_PIES };
            for (const eje of ['x', 'y']) {
                const largoMundo = eje === 'x' ? mundo.ancho : mundo.alto;
                const tope = largoMundo - vista[eje];
                // Mira un poco hacia adelante: se ve lo que viene, no lo que queda atrás. Norte siempre arriba.
                const adelante = quieto ? 0 : m.rumbo[eje] * Math.min(1, m.rapidez / VELOCIDAD) * vista[eje] * CAMARA_ADELANTE;
                const deseada = m[eje] + adelante - vista[eje] * pies[eje];
                if (!m.camaraLista) {
                    m.camara[eje] = deseada;
                }
                else {
                    // Resorte con amortiguación crítica: la cámara tarda en arrancar y no rebota.
                    const atraso = deseada - m.camara[eje];
                    const zona = vista[eje] * CAMARA_ZONA;
                    const falta = Math.abs(atraso) > zona ? atraso - Math.sign(atraso) * zona : 0;
                    m.camaraVel[eje] += (CAMARA_RAPIDEZ * CAMARA_RAPIDEZ * falta - 2 * CAMARA_RAPIDEZ * m.camaraVel[eje]) * dt;
                    m.camara[eje] += m.camaraVel[eje] * dt;
                }
                const previa = m.camara[eje];
                m.camara[eje] = Math.max(m[eje] - vista[eje] * (1 - CAMARA_BORDE), Math.min(m[eje] - vista[eje] * CAMARA_BORDE, m.camara[eje]));
                // Si el mundo cabe entero en la pantalla, se centra.
                m.camara[eje] = tope <= 0 ? tope / 2 : Math.max(0, Math.min(tope, m.camara[eje]));
                // Si el guía la empuja desde el borde, o llega al final del mundo, pierde el impulso.
                if (m.camara[eje] !== previa && dt > 0)
                    m.camaraVel[eje] = eje === 'x' ? dx / dt : dy / dt;
                if (m.camara[eje] === 0 || m.camara[eje] === tope)
                    m.camaraVel[eje] = 0;
            }
            m.camaraLista = true;
            // Avisa qué parte del mundo hay que dibujar cuando la cámara cambia de cuadro.
            const v = {
                x0: Math.floor((m.camara.x - MARGEN_VISTA) / CUADRO_VISTA) * CUADRO_VISTA,
                y0: Math.floor((m.camara.y - MARGEN_VISTA) / CUADRO_VISTA) * CUADRO_VISTA,
                x1: Math.ceil((m.camara.x + vista.x + MARGEN_VISTA) / CUADRO_VISTA) * CUADRO_VISTA,
                y1: Math.ceil((m.camara.y + vista.y + MARGEN_VISTA + 200) / CUADRO_VISTA) * CUADRO_VISTA,
            };
            const clave = `${v.x0},${v.y0},${v.x1},${v.y1}`;
            if (clave !== cuadroVista) {
                cuadroVista = clave;
                setVentana(v);
            }
            if (suelo.current)
                suelo.current.style.transform = `scale(${escala}) translate3d(${-m.camara.x}px, ${-m.camara.y}px, 0)`;
            if (guia.current) {
                guia.current.style.transform = `translate3d(${m.x}px, ${m.y}px, 0)`;
                guia.current.dataset.mira = m.mira > 0 ? 'der' : 'izq';
                // Lo que está más abajo en el mapa queda por delante.
                guia.current.style.zIndex = String(Math.round(m.y));
                // Si el guía queda detrás de una copa, el árbol se vuelve translúcido para no perderlo.
                mundo.arboles.forEach((a, i) => {
                    const el = arboles.current[i];
                    if (!el)
                        return;
                    const tipo = mundo.tiposArbol[a.tipo];
                    const tapa = m.y < a.y && m.y > a.y - tipo.alto * a.escala * 0.8 && Math.abs(m.x - a.x) < tipo.ancho * a.escala * 0.36 ? 'si' : 'no';
                    if (el.dataset.tapa !== tapa)
                        el.dataset.tapa = tapa;
                });
                // Se inclina hacia donde va y trota mientras avanza.
                const anda = Math.hypot(dx, dy) > 0.3;
                if (anda !== andaba) {
                    andaba = anda;
                    guia.current.dataset.anda = anda ? 'si' : 'no';
                }
                const inclina = Math.round(Math.max(-1, Math.min(1, dx / (VELOCIDAD * dt || 1))) * 13);
                if (inclina !== inclinacion) {
                    inclinacion = inclina;
                    guia.current.style.setProperty('--inclina', `${inclina}deg`);
                }
                // Trote atado a lo que avanza: un saltito por zancada, más alto cuanto más rápido va,
                // para que los pies no patinen al arrancar ni al frenar.
                const img = imagenGuia.current;
                if (img && !quieto) {
                    if (anda) {
                        const recorre = Math.hypot(dx, dy);
                        fase += (recorre / ZANCADA) * Math.PI;
                        const u = Math.abs(Math.sin(fase));
                        const k = Math.min(1, recorre / (VELOCIDAD * dt || 1)) * 0.75 + 0.25;
                        img.style.transform = `translateY(${((2 - 16 * u) * k).toFixed(1)}px) scale(${(1 + (0.07 - 0.12 * u) * k).toFixed(3)}, ${(1 + (0.14 * u - 0.08) * k).toFixed(3)})`;
                    }
                    else if (img.style.transform) {
                        img.style.transform = '';
                        fase = 0;
                    }
                }
                // Estela de chispas detrás del guía.
                esperaChispa -= dt * 1000;
                if (anda && !quieto && esperaChispa <= 0 && chispas.current) {
                    esperaChispa = MS_ENTRE_CHISPAS;
                    const chispa = chispas.current.children[turnoChispa++ % CHISPAS];
                    const largo = Math.hypot(dx, dy) || 1;
                    const cx = m.x - (dx / largo) * 30 + (Math.random() - 0.5) * 30;
                    const cy = m.y - 46 - (dy / largo) * 26 + (Math.random() - 0.5) * 40;
                    const colores = vivo.current.colores;
                    chispa.style.background = colores[Math.floor(Math.random() * colores.length)];
                    const giro = Math.random() * 180;
                    chispa.animate([
                        { transform: `translate3d(${cx}px, ${cy}px, 0) scale(1) rotate(${giro}deg)`, opacity: 1 },
                        { transform: `translate3d(${cx - (dx / largo) * 36}px, ${cy - (dy / largo) * 36 + 22}px, 0) scale(0.15) rotate(${giro + 160}deg)`, opacity: 0 },
                    ], { duration: 620, easing: 'ease-out' });
                }
            }
            // Animales: cada uno da vueltas a su manera alrededor de su punto. Si el niño se
            // acerca, saludan con su palabra (que va al álbum) y se apartan un poco.
            const seg = ahora / 1000;
            mundo.criaturas.forEach((c, i) => {
                const el = criaturas.current[i];
                if (!el)
                    return;
                let cx = c.x;
                let cy = c.y;
                if (c.movimiento !== 'salta' && !quieto) {
                    const t = seg * c.rapidez + i * 2.1;
                    const temblor = c.movimiento === 'planea' ? 0 : c.movimiento === 'zumba' ? 7 : 14;
                    huida[i].x *= Math.exp(-1.2 * dt);
                    huida[i].y *= Math.exp(-1.2 * dt);
                    cx += Math.sin(t * 0.61) * c.radio + Math.sin(t * 5.3) * temblor + huida[i].x;
                    cy += Math.sin(t * 0.83 + 1.3) * c.radio * 0.6 + Math.cos(t * 4.1) * temblor + huida[i].y;
                    el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
                    const mira = Math.cos(t * 0.61) >= 0 ? 'der' : 'izq';
                    if (el.dataset.mira !== mira)
                        el.dataset.mira = mira;
                }
                const lejos = Math.hypot(cx - m.x, cy - (m.y - 45));
                if (c.palabra && !m.pausa && lejos < RADIO_SALUDO && ahora - (saludadas.get(i) ?? -Infinity) > MS_ENTRE_SALUDOS) {
                    saludadas.set(i, ahora);
                    const palabra = c.palabra;
                    agregarAlAlbum(palabra);
                    sonar('estrella');
                    window.setTimeout(() => decir(palabra.en, vozIngles), 250);
                    setDestello({ palabra, x: cx, y: cy, n: 1000 + i + Math.round(ahora) });
                    if (c.movimiento !== 'salta') {
                        huida[i].x = ((cx - m.x) / (lejos || 1)) * 150;
                        huida[i].y = ((cy - (m.y - 45)) / (lejos || 1)) * 150;
                    }
                }
            });
            // Copas de primer plano: se desplazan más que el suelo.
            if (frente.current) {
                const fx = m.camara.x * PARALAJE_FRENTE + (vista.x * (PARALAJE_FRENTE - 1)) / 2;
                const fy = m.camara.y * PARALAJE_FRENTE + (vista.y * (PARALAJE_FRENTE - 1)) / 2;
                frente.current.style.transform = `scale(${escala}) translate3d(${-fx}px, ${-fy}px, 0)`;
            }
            // Marca del lugar al que va.
            if (meta.current) {
                // Donde el guía de verdad va a parar (no donde cayó el dedo); se apaga al llegar.
                const o = m.pausa || m.pendiente || !m.ruta ? null : m.ruta[m.ruta.length - 1];
                if (o)
                    meta.current.style.transform = `translate3d(${o.x}px, ${o.y}px, 0)`;
                const ver = o ? 'si' : 'no';
                if (meta.current.dataset.ver !== ver)
                    meta.current.dataset.ver = ver;
            }
            // Brújula: apunta a la misión elegida cuando queda fuera de la pantalla.
            if (brujula.current) {
                const elegida = vivo.current.rumbo;
                const px = elegida ? (elegida.x - m.camara.x) * escala : 0;
                const py = elegida ? (elegida.y - m.camara.y) * escala : 0;
                const fuera = elegida && (px < 20 || px > tam.ancho - 20 || py < 20 || py > tam.alto - 20);
                if (fuera) {
                    const bx = Math.max(42, Math.min(tam.ancho - 42, px));
                    const by = Math.max(110, Math.min(tam.alto - 60, py));
                    const giro = Math.atan2(py - by, px - bx);
                    brujula.current.style.transform = `translate3d(${bx}px, ${by}px, 0) rotate(${giro}rad)`;
                }
                const ver = fuera ? 'si' : 'no';
                if (brujula.current.dataset.ver !== ver)
                    brujula.current.dataset.ver = ver;
            }
            cuadro = requestAnimationFrame(paso);
        };
        cuadro = requestAnimationFrame(paso);
        const bajar = (e) => m.teclas.add(e.key.toLowerCase());
        const subir = (e) => m.teclas.delete(e.key.toLowerCase());
        window.addEventListener('keydown', bajar);
        window.addEventListener('keyup', subir);
        return () => {
            cancelAnimationFrame(cuadro);
            window.removeEventListener('keydown', bajar);
            window.removeEventListener('keyup', subir);
        };
    }, [tam.alto, mundo, vozIngles]);
    // Pasa un punto de la pantalla a coordenadas del mundo.
    const alMundo = (x, y) => ({
        x: x / mov.current.escala + mov.current.camara.x,
        y: y / mov.current.escala + mov.current.camara.y,
    });
    // El dedo: tocar en cualquier parte lleva al guía hasta ahí por los caminos; si el dedo se
    // queda apoyado o se arrastra, el guía lo sigue (la ruta se recalcula de vez en cuando).
    const apuntar = (e) => {
        const m = mov.current;
        if (m.pausa || !e.isPrimary || e.target.closest('button'))
            return;
        if (e.type === 'pointermove' && e.buttons === 0 && e.pointerType === 'mouse')
            return;
        const caja = marco.current.getBoundingClientRect();
        const x = e.clientX - caja.left;
        const y = e.clientY - caja.top;
        if (e.type === 'pointermove') {
            // Un temblor del dedo no es arrastrar.
            if (m.dedo && Math.hypot(x - m.dedo.x, y - m.dedo.y) < UMBRAL_ARRASTRE && !m.arrastra)
                return;
            m.arrastra = true;
            m.dedo = { x, y };
            return;
        }
        const punto = alMundo(x, y);
        m.dedo = { x, y };
        m.arrastra = false;
        m.sigue = false;
        m.dedoEn = performance.now();
        m.destinoDedo = punto;
        sonar('toque');
        // Una luciérnaga tocada: va hacia ella y la atrapa al llegar, aunque esté entre los árboles.
        const luz = mundo.luciernagas.findIndex((l, i) => !atrapadas.has(i) && Math.hypot(l.x - punto.x, l.y - punto.y) < RADIO_TOQUE_LUCIERNAGA);
        if (luz >= 0) {
            ondear(punto.x, punto.y);
            irA(mundo.luciernagas[luz], `luz-${luz}`);
            return;
        }
        // Muy adentro del bosque o del agua: no se va a ninguna parte; el guía mira y duda.
        const llegada = caminos.cercano(punto.x, punto.y);
        if (!llegada || Math.hypot(llegada.x - punto.x, llegada.y - punto.y) > LEJOS_DEL_CAMINO) {
            ondear(punto.x, punto.y, true);
            detener();
            dudar(punto.x);
            return;
        }
        ondear(punto.x, punto.y);
        irA(punto, null);
        m.sigue = true;
    };
    const soltar = (e) => {
        if (e.isPrimary)
            mov.current.dedo = null;
    };
    // "Hmm": se voltea hacia el punto y mueve la cabeza; sin rojo ni sonido de error.
    const dudar = (x) => {
        const g = guia.current;
        if (!g)
            return;
        mov.current.mira = x >= mov.current.x ? 1 : -1;
        g.dataset.mira = mov.current.mira > 0 ? 'der' : 'izq';
        if (sinMovimiento())
            return;
        g.querySelector('.guia__cuerpo')?.animate([{ rotate: '0deg' }, { rotate: '-9deg' }, { rotate: '8deg' }, { rotate: '-5deg' }, { rotate: '0deg' }], { duration: 650, easing: 'ease-in-out' });
    };
    // Onda en el punto tocado: muestra la causa de que el guía se mueva.
    const turnoOnda = useRef(0);
    const ondear = (x, y, gris = false) => {
        const caja = ondas.current;
        if (!caja)
            return;
        const onda = caja.children[turnoOnda.current++ % caja.children.length];
        onda.dataset.gris = gris ? 'si' : 'no';
        const lugar = `translate3d(${x}px, ${y}px, 0)`;
        onda.animate(sinMovimiento()
            ? [{ transform: `${lugar} scale(1)`, opacity: 0.9 }, { transform: `${lugar} scale(1)`, opacity: 0 }]
            : [{ transform: `${lugar} scale(0.25)`, opacity: 1 }, { transform: `${lugar} scale(1.5)`, opacity: 0 }], { duration: 560, easing: 'ease-out' });
    };
    const tocarCosa = (cosa) => {
        const m = mov.current;
        if (Math.hypot(cosa.x - m.x, cosa.y - m.y) < RADIO_CERCA) {
            abrir(cosa);
            return;
        }
        sonar('salto');
        // Su punto de llegada en el camino: frente a la cosa, o lo caminable más cercano a eso.
        const ruta = irA({ x: cosa.x, y: cosa.y + (cosa.tipo === 'toma' ? 40 : 62) }, cosa.id);
        if (ruta && cosa.tipo !== 'toma')
            anunciarColores(ruta);
    };
    /** Dice y muestra qué camino seguir, por color, cuando el viaje es largo. */
    const anunciarColores = (ruta) => {
        const largo = ruta.reduce((s, p, i) => (i ? s + Math.hypot(p.x - ruta[i - 1].x, p.y - ruta[i - 1].y) : 0), 0);
        const colores = coloresDeRuta(mundo, ruta, abiertos);
        if (largo < 450 || !colores.length)
            return;
        setAviso((a) => ({ colores, n: (a?.n ?? 0) + 1 }));
        window.setTimeout(() => decir(fraseDeColores(colores), vozEspanol), 350);
    };
    /** Al elegir destino en una charla: la brújula apunta y se dice qué color seguir desde aquí. */
    const elegirDestino = (id) => {
        fijarDestino(id);
        const c = cosas.find((x) => x.id === id);
        const m = mov.current;
        const ruta = c && caminos.ruta({ x: m.x, y: m.y }, { x: c.x, y: c.y + 62 });
        if (ruta)
            window.setTimeout(() => anunciarColores(ruta), 300);
    };
    const cosa = (id) => cosas.find((c) => c.id === id);
    const restantes = mundo.luciernagas.length - atrapadas.size;
    return (_jsxs("div", { ref: marco, className: "mundo", onPointerDown: (e) => {
            if (e.isPrimary && !e.target.closest('button'))
                e.currentTarget.setPointerCapture(e.pointerId);
            apuntar(e);
        }, onPointerMove: (e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId))
                apuntar(e);
        }, onPointerUp: soltar, onPointerCancel: soltar, onLostPointerCapture: soltar, children: [_jsxs("div", { ref: suelo, className: "mundo__suelo", style: { width: mundo.ancho, height: mundo.alto }, children: [mundo.mapaLapiz ? (_jsxs(_Fragment, { children: [todoPintado && _jsx("img", { className: "mundo__mapa", src: base + mundo.mapa, alt: "", draggable: false }), _jsx("img", { className: `mundo__mapa mundo__lapiz${todoPintado ? ' es-pintada' : ''}`, src: base + mundo.mapaLapiz, alt: "", draggable: false }), (mundo.manchas ?? []).map((mc, i) => encendidas.includes(mc.zona) ? (_jsx("span", { className: `mancha${pintadas.has(mc.zona) ? '' : ' es-nueva'}`, style: {
                                    left: mc.x - mc.r,
                                    top: mc.y - mc.r,
                                    width: mc.r * 2,
                                    height: mc.r * 2,
                                    backgroundImage: `url(${base + mundo.mapa})`,
                                    backgroundSize: `${mundo.ancho}px ${mundo.alto}px`,
                                    backgroundPosition: `${mc.r - mc.x}px ${mc.r - mc.y}px`,
                                    animationDelay: `${mc.retraso ?? (i % 8) * 0.12}s`,
                                }, "aria-hidden": "true" }, `mancha-${i}`)) : null)] })) : (_jsx("img", { className: "mundo__mapa", src: base + mundo.mapa, alt: "", draggable: false })), _jsx("canvas", { ref: penumbra, className: "mundo__penumbra", width: Math.ceil(mundo.ancho / REDUCCION_PENUMBRA), height: Math.ceil(mundo.alto / REDUCCION_PENUMBRA), "aria-hidden": "true" }), _jsx("div", { className: "mundo__nubes", "aria-hidden": "true" }), tam.alto > 0 && (_jsxs(_Fragment, { children: [mundo.huellas.map((h, i) => enVista(h.x, h.y) ? (_jsx("span", { className: `huella${!h.mision || progreso.misiones[h.mision] ? ' es-hecha' : ''}`, style: { left: h.x, top: h.y }, "aria-hidden": "true", children: h.icono ? _jsx("img", { src: base + h.icono, alt: "", width: "40", height: "40", loading: "lazy", draggable: false }) : '★' }, i)) : null), (mundo.letreros ?? []).map((l, i) => enVista(l.x, l.y) ? (_jsxs("div", { className: "letrero", style: { left: l.x, top: l.y, zIndex: Math.round(l.y) }, children: [_jsx("div", { className: "letrero__tabla", children: l.lleva.map(({ mision: id, color, nombre, giro }) => {
                                            const m = misiones.find((x) => x.id === id);
                                            const esPuerta = id === 'puente';
                                            if (!m && !esPuerta)
                                                return null;
                                            const titulo = m ? m.titulo : puerta.destino;
                                            return (_jsxs("button", { type: "button", className: `letrero__lugar${m && progreso.misiones[id] ? ' es-hecha' : ''}`, style: { borderColor: color }, onClick: () => tocarCosa(cosa(id)), "aria-label": `Ir a ${titulo}: camino ${nombre}`, children: [_jsx("img", { src: base + (m ? m.icono : personajes[puerta.personaje].imagen), alt: "", width: "34", height: "34", draggable: false }), _jsx("span", { className: "letrero__flecha", style: { background: color, rotate: `${giro}deg` }, "aria-hidden": "true", children: "\u279C" })] }, id));
                                        }) }), _jsx("span", { className: "letrero__palo", "aria-hidden": "true" })] }, `letrero-${i}`)) : null), mundo.arboles.map((a, i) => {
                                if (!enVista(a.x, a.y))
                                    return null;
                                const tipo = mundo.tiposArbol[a.tipo];
                                return (_jsx("div", { ref: (el) => {
                                        arboles.current[i] = el;
                                    }, className: `arbol${conLuz(a.x, a.y) ? '' : ' arbol--apagado'}`, style: { left: a.x, top: a.y, zIndex: Math.round(a.y) }, "aria-hidden": "true", children: _jsx("img", { src: base + tipo.imagen, alt: "", width: Math.round(tipo.ancho * a.escala), height: Math.round(tipo.alto * a.escala), loading: "lazy", draggable: false, className: i % 3 === 0 ? 'arbol__mece' : undefined, style: { animationDelay: `${-(i % 7) * 0.9}s` } }) }, i));
                            }), mundo.objetos.map((o, i) => {
                                if (!enVista(o.x, o.y) || !pintada(o.aparece))
                                    return null;
                                const encendido = conLuz(o.x, o.y);
                                const lapiz = !pintada(o.zona);
                                const nuevo = o.aparece && !pintadas.has(o.aparece);
                                return (_jsx("div", { className: `objeto${encendido ? '' : ' arbol--apagado'}${o.luz && encendido ? ' objeto--luz' : ''}${lapiz ? ' objeto--lapiz' : ''}${nuevo ? ' es-nuevo' : ''}`, style: { left: o.x, top: o.y, zIndex: Math.round(o.y) }, "aria-hidden": "true", children: _jsx("img", { src: base + o.imagen, alt: "", width: o.ancho, loading: "lazy", draggable: false }) }, i));
                            }), mundo.criaturas.map((c, i) => !pintada(c.aparece) ? null : (_jsx("div", { ref: (el) => {
                                    criaturas.current[i] = el;
                                }, className: `criatura criatura--${c.movimiento}${c.aparece && !pintadas.has(c.aparece) ? ' es-nuevo' : ''}`, style: { transform: `translate3d(${c.x}px, ${c.y}px, 0)`, zIndex: c.movimiento === 'salta' ? Math.round(c.y) : mundo.alto + 10 }, "aria-hidden": "true", children: _jsx("img", { src: base + c.imagen, alt: "", width: c.ancho, draggable: false, style: { animationDelay: `${-i * 0.37}s` } }) }, i))), mundo.luciernagas.map((l, i) => atrapadas.has(i) ? null : _jsx("span", { className: "luciernaga", style: { left: l.x, top: l.y, zIndex: mundo.alto + 15, animationDelay: `${-i * 0.7}s` }, "aria-hidden": "true" }, i)), destello && (_jsxs("span", { className: "destello", style: { left: destello.x, top: destello.y, zIndex: mundo.alto + 30 }, children: [_jsx("img", { src: base + destello.palabra.icono, alt: "", width: "52", height: "52", draggable: false }), destello.palabra.en] }, destello.n)), mundo.habitantes.map((h) => {
                                const c = cosa(h.id);
                                const ayudado = progreso.ayudados.includes(h.id);
                                // Recupera el color cuando vuelve su palabra o cuando su claro se enciende.
                                const gris = Boolean(h.encargo) && !ayudado && !(h.zona && encendidas.includes(h.zona));
                                return (_jsxs("button", { type: "button", className: `habitante${cerca === h.id ? ' es-cerca' : ''}${gris ? ' habitante--gris' : ''}${h.encargo && !ayudado ? ' habitante--pide' : ''}${ayudado ? ' habitante--brilla' : ''}`, style: { left: c.x, top: c.y, zIndex: Math.round(c.y) }, onClick: () => tocarCosa(c), "aria-label": `Hablar con ${personajes[h.personaje].nombre}`, children: [_jsx("img", { src: base + personajes[h.personaje].imagen, alt: "", width: personajes[h.personaje].ancho ?? 96, draggable: false, style: { animationDelay: `${-c.indice * 0.6}s` } }), _jsx("span", { className: "globito", children: h.encargo && !ayudado ? '❗' : '💬' })] }, h.id));
                            }), misiones.map((m) => {
                                const c = cosa(m.id);
                                const hecha = Boolean(progreso.misiones[m.id]);
                                const elegida = progreso.destino === m.id;
                                const dormida = !despierta(m);
                                return (_jsxs("button", { type: "button", className: `nodo nodo--${hecha ? 'hecha' : dormida ? 'cerrada' : 'abierta'}${elegida ? ' nodo--siguiente' : ''}${cerca === m.id ? ' es-cerca' : ''}`, style: { left: c.x, top: c.y, zIndex: Math.round(c.y) }, onClick: () => tocarCosa(c), "aria-label": m.titulo, children: [_jsx("span", { className: "nodo__isla" }), _jsx("span", { className: "nodo__farol", children: _jsx("img", { src: base + m.icono, alt: "", width: "44", height: "44", draggable: false }) }), hecha && _jsx("span", { className: "nodo__sello", children: progreso.misiones[m.id].mejoras ? '🏅' : '✓' }), dormida && _jsx("span", { className: "nodo__sello nodo__sello--dormida", children: "\uD83D\uDCA4" }), _jsx("span", { className: "globito", children: dormida ? '💤' : '▶' })] }, m.id));
                            }), _jsxs("button", { type: "button", className: `puerta${puertaAbierta ? ' puerta--abierta' : ''}${cerca === 'puente' ? ' es-cerca' : ''}`, style: { left: puerta.x, top: puerta.y, zIndex: Math.round(puerta.y) }, onClick: () => tocarCosa(cosa('puente')), "aria-label": `Ir a ${puerta.destino}: ${farolesEncendidos} de ${faroles.length} misiones terminadas`, children: [_jsx("img", { src: base + personajes[puerta.personaje].imagen, alt: "", width: "120", height: "82", draggable: false }), _jsxs("span", { className: "puerta__cuenta", children: ["\uD83D\uDCC4 ", farolesEncendidos, "/", faroles.length] }), _jsx("span", { className: "globito", children: "\uD83D\uDCAC" })] }), vecinoActivo?.encargo?.opciones.map((p, i) => {
                                const c = cosa(`toma-${i}`);
                                return carga?.en === p.en ? null : (_jsx("button", { type: "button", className: "toma", style: { left: c.x, top: c.y, zIndex: Math.round(c.y) }, onClick: () => tocarCosa(c), "aria-label": p.en, children: _jsx("img", { src: base + p.icono, alt: "", width: "46", height: "46", draggable: false }) }, p.en));
                            }), _jsx("div", { ref: rastro, "aria-hidden": "true", children: Array.from({ length: RASTROS }, (_, i) => (_jsx("span", { className: "rastro", "data-ver": "no" }, i))) }), _jsx("span", { ref: meta, className: "meta", "data-ver": "no", "aria-hidden": "true" }), _jsxs("div", { ref: ondas, "aria-hidden": "true", children: [_jsx("span", { className: "onda-toque" }), _jsx("span", { className: "onda-toque" }), _jsx("span", { className: "onda-toque" })] }), _jsx("div", { ref: chispas, "aria-hidden": "true", children: Array.from({ length: CHISPAS }, (_, i) => (_jsx("span", { className: "chispa" }, i))) }), _jsxs("div", { ref: guia, className: "guia", "data-anda": "no", children: [_jsx("span", { className: "guia__sombra" }), _jsx("div", { className: "guia__cuerpo", children: _jsx(Figura, { ref: imagenGuia, heroe: heroe, puestos: puestos, base: base, ancho: heroe.ancho }) }), carga && (_jsx("span", { className: "guia__carga", children: _jsx("img", { src: base + carga.icono, alt: carga.en, width: "38", height: "38", draggable: false }) }, carga.en))] })] }))] }), _jsx("div", { ref: frente, className: "mundo__frente", "aria-hidden": "true", children: mundo.frente.map((f, i) => (_jsx("img", { src: base + mundo.tiposArbol[f.tipo].imagen, alt: "", width: mundo.tiposArbol[f.tipo].ancho * 2, loading: "lazy", draggable: false, style: { left: f.x * PARALAJE_FRENTE, top: f.y * PARALAJE_FRENTE } }, i))) }), _jsxs("div", { className: "marcador", "aria-label": `${progreso.estrellas} ${progreso.estrellas === 1 ? 'calcomanía' : 'calcomanías'}`, children: [_jsx("span", { className: "marcador__estrella", children: _jsx(Calcomania, { alto: 36 }) }, progreso.estrellas), _jsx("span", { children: progreso.estrellas })] }), _jsxs("div", { className: "lugar", children: [territorio.nombre, mundo.luciernagas.length > 0 && (_jsxs("span", { className: "lugar__luciernagas", "aria-label": `Luciérnagas atrapadas: ${atrapadas.size}`, children: [_jsx("i", { className: "lugar__punto", "aria-hidden": "true" }), " ", atrapadas.size, "/", mundo.luciernagas.length, restantes === 0 ? ' ✓' : ''] }))] }), !charla && !panel && (_jsxs("div", { className: "utiles", children: [_jsxs("button", { type: "button", className: `utiles__vestidor${hayPiezaNueva ? ' es-nuevo' : ''}`, onClick: () => (sonar('toque'), setPanel('vestidor')), "aria-label": hayPiezaNueva ? 'Vestir al personaje: hay algo nuevo' : 'Vestir al personaje', children: [_jsx("img", { src: base + heroe.imagen, alt: "", width: "56", height: "56", draggable: false }), hayPiezaNueva && _jsx("small", { children: "\uD83C\uDF81" })] }), _jsxs("button", { type: "button", onClick: () => (sonar('toque'), setPanel('album')), "aria-label": `Álbum: ${progreso.album.length} palabras`, children: ["\uD83D\uDCD6", _jsx("small", { children: progreso.album.length })] }), _jsx("button", { type: "button", onClick: () => (sonar('toque'), setPanel('mapa')), "aria-label": "Mapa", children: "\uD83D\uDDFA\uFE0F" })] })), panel === 'album' && (_jsx(Album, { palabras: progreso.album, repasar: progreso.repasar, total: palabrasDelMundo, recuerdos: recuerdos, sinVideo: sinVideo, onVerRecuerdo: (id) => {
                    setSinVideo(null);
                    setPanel(null);
                    setCine(id);
                }, base: base, vozIngles: vozIngles, onCerrar: () => (setSinVideo(null), setPanel(null)) })), cine && cinematicas[cine] && (_jsx(Cinematica, { cine: cinematicas[cine], base: base, vozEspanol: vozEspanol, onTerminar: (vista) => {
                    // Si no cargó, se vuelve al álbum y la tarjeta lo muestra; nada de mensajes de error.
                    setSinVideo(vista ? null : cine);
                    setCine(null);
                    setPanel('album');
                } })), panel === 'vestidor' && (_jsx(Vestidor, { heroe: heroe, accesorios: accesorios, estelas: estelas, estela: estela.id, estrellas: progreso.estrellas, puestos: progreso.accesorios ?? {}, vistos: progreso.accesoriosVistos ?? [], base: base, alTocarCerrada: () => decirAyuda({ ayudas, modo, idiomaVoz: vozIngles, vozHistoria: vozEspanol }, 'vestidor-pronto'), onCerrar: () => (callar(), setPanel(null)) })), panel === 'mapa' && (_jsx(MiniMapa, { imagen: base + (mundo.mapaLapiz && !todoPintado ? mundo.mapaLapiz : mundo.mapa), ancho: mundo.ancho, alto: mundo.alto, yo: { x: mov.current.x, y: mov.current.y, imagen: base + heroe.imagen }, misiones: misiones.map((m) => ({ id: m.id, x: m.x, y: m.y, icono: base + m.icono, hecha: Boolean(progreso.misiones[m.id]), elegida: progreso.destino === m.id, dormida: !despierta(m) })), vecinos: mundo.habitantes.filter((h) => h.encargo).map((h) => ({ id: h.id, x: h.x, y: h.y, imagen: base + personajes[h.personaje].imagen, ayudado: progreso.ayudados.includes(h.id) })), puente: { x: puerta.x, y: puerta.y, abierto: puertaAbierta }, onCerrar: () => setPanel(null) })), aviso && !charla && !panel && (_jsx("div", { className: "rumbo-color", role: "status", children: aviso.colores.map((c, i) => (_jsxs("span", { className: "rumbo-color__paso", children: [i > 0 && _jsx("span", { "aria-hidden": "true", children: "\u279C" }), _jsx("span", { className: "rumbo-color__muestra", style: { background: c.color }, "aria-hidden": "true" }), c.nombre] }, i))) }, aviso.n)), !charla && !panel && (_jsx("div", { ref: brujula, className: "brujula", "data-ver": "no", "aria-hidden": "true", children: _jsx("span", { children: "\u279C" }) })), charla && (_jsx(Dialogo, { lineas: charla.lineas, luego: charla.luego, escenas: escenas, personajes: personajes, base: base, modo: modo, vozIngles: vozIngles, vozEspanol: vozEspanol, onDestino: elegirDestino, onCerrar: () => {
                    const despues = charla.alCerrar;
                    setCharla(null);
                    despues?.();
                } }))] }));
}
