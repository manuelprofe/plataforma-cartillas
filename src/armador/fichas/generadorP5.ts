// Generadores puros y deterministas de la Parte 5:
// Monedas y billetes colombianos, Relojes, Recta numérica y Ordenar la oración.
// Cero oraciones inventadas en código: Ordenar la oración usa solo oraciones reales del tema
// o escritas por el docente (guardadas únicamente en localStorage del navegador).
import dibujosJson from './dibujos.json';
import type {
  ContextoTema,
  DenominacionCol,
  DibujoObjeto,
  FichaMonedasBilletes,
  FichaOrdenarOracion,
  FichaRectaNumerica,
  FichaRelojes,
  HoraReloj,
  ItemMonedasBilletes,
  ItemOrdenarOracion,
  ItemRectaNumerica,
  ItemReloj,
  MarcaRecta,
  ModoMonedas,
  ModoRecta,
  ModoRelojes,
  OpcionesFicha,
  PiezaDinero,
} from './tipos';

const OBJETOS_DIBUJO = dibujosJson.objetos as DibujoObjeto[];

/** Denominaciones vigentes hoy en Colombia (sin moneda de $20 ni billete de $1.000). */
export const MONEDAS_VIGENTES: readonly DenominacionCol[] = [50, 100, 200, 500, 1000];
export const BILLETES_VIGENTES: readonly DenominacionCol[] = [2000, 5000, 10000, 20000, 50000, 100000];

/** Objetos cotidianos de tienda escolar ya presentes en dibujos.json (R2). */
const IDS_TIENDA_ESCOLAR = [
  'lapiz',
  'borrador',
  'tajalapiz',
  'regla',
  'cuaderno',
  'libro',
  'morral',
  'lonchera',
  'arepa',
  'empanada',
  'pan',
  'galleta',
  'helado',
  'jugo',
  'banano',
  'manzana',
  'mango',
  'naranja',
  'pelota',
  'pegante',
  'tijeras',
] as const;

const ARTICULOS_TIENDA: DibujoObjeto[] = IDS_TIENDA_ESCOLAR.map((id) =>
  OBJETOS_DIBUJO.find((o) => o.id === id),
).filter((o): o is DibujoObjeto => Boolean(o));

// ---------------------------------------------------------------- Formato colombiano y azar

/** Formatea pesos colombianos con punto de miles y sin espacio tras el signo: $50, $500, $1.000, $50.000. */
export function formatearPesos(valor: number): string {
  const n = Math.max(0, Math.round(valor));
  return `$${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

/** Formatea enteros con punto de miles colombiano (1.000, 2.500). */
export function formatearEnteroCo(valor: number): string {
  const signo = valor < 0 ? '-' : '';
  const n = Math.abs(Math.round(valor));
  return `${signo}${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

/** Formatea decimales con coma colombiana (0,5 · 1,2). */
export function formatearDecimalCo(valor: number, decimales = 1): string {
  return valor.toFixed(decimales).replace('.', ',');
}

export function formatearHora(h: HoraReloj): string {
  return `${h.horas}:${String(h.minutos).padStart(2, '0')}`;
}

function crearAzar(semilla: number) {
  let a = (semilla >>> 0) || 1;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function entero(azar: () => number, min: number, max: number): number {
  const lo = Math.ceil(min);
  const hi = Math.floor(max);
  if (hi <= lo) return lo;
  return lo + Math.floor(azar() * (hi - lo + 1));
}

function barajar<T>(lista: readonly T[], azar: () => number): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function normalizar(texto?: string): string {
  return (texto ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function esPiezaBillete(v: DenominacionCol): boolean {
  return v >= 2000;
}

function crearPieza(v: DenominacionCol): PiezaDinero {
  return { valor: v, tipo: esPiezaBillete(v) ? 'billete' : 'moneda' };
}

// ---------------------------------------------------------------- Persistencia local de oraciones propias (R3)

const LLAVE_ORACIONES_LOCALES = 'pc_fichas_oraciones_v1';

function claveOracionLocal(cartillaId: string, claveTema: string): string {
  return `${cartillaId}|${claveTema}`;
}

export function cargarOracionesLocales(cartillaId: string, claveTema: string): string {
  if (typeof localStorage === 'undefined' || !cartillaId || !claveTema) return '';
  try {
    const mapa = JSON.parse(localStorage.getItem(LLAVE_ORACIONES_LOCALES) ?? '{}') as Record<string, string>;
    const v = mapa[claveOracionLocal(cartillaId, claveTema)];
    return typeof v === 'string' ? v : '';
  } catch {
    return '';
  }
}

export function guardarOracionesLocales(cartillaId: string, claveTema: string, texto: string): void {
  if (typeof localStorage === 'undefined' || !cartillaId || !claveTema) return;
  try {
    const mapa = JSON.parse(localStorage.getItem(LLAVE_ORACIONES_LOCALES) ?? '{}') as Record<string, string>;
    const k = claveOracionLocal(cartillaId, claveTema);
    if (texto.trim()) {
      mapa[k] = texto;
    } else {
      delete mapa[k];
    }
    localStorage.setItem(LLAVE_ORACIONES_LOCALES, JSON.stringify(mapa));
  } catch {
    // Sin almacenamiento local, se mantiene en memoria durante la sesión.
  }
}

/** Parsea las oraciones escritas por el docente (una por línea, entre 3 y 12 palabras). */
export function parsearOracionesDocente(texto: string | undefined): string[] {
  if (!texto) return [];
  const salida: string[] = [];
  const vistas = new Set<string>();
  for (const linea of texto.split(/\r?\n/)) {
    const limpia = linea.replace(/\s+/g, ' ').trim();
    if (!limpia) continue;
    const palabras = limpia.replace(/^[¿¡]+|[.!?]+$/g, '').trim().split(/\s+/).filter(Boolean);
    if (palabras.length < 3 || palabras.length > 12) continue;
    const final = /[.!?]$/.test(limpia) ? limpia : `${limpia}.`;
    const clave = final.toLowerCase();
    if (vistas.has(clave)) continue;
    vistas.add(clave);
    salida.push(final);
  }
  return salida;
}

/** Indica si «Ordenar la oración» puede ofrecerse para este tema y grado (Condiciones 3 y 4). */
export function ordenarOracionDisponible(contexto: ContextoTema | null, oracionesPropias?: string): boolean {
  if (!contexto) return false;
  // Condición 3 y R1: oculto en Transición.
  if (contexto.grado <= 0) return false;
  if (contexto.materia !== 'Español' && contexto.materia !== 'Inglés') return false;
  const propias = parsearOracionesDocente(oracionesPropias);
  const delTema = contexto.oraciones ?? [];
  return propias.length > 0 || delTema.length > 0;
}

// ---------------------------------------------------------------- Modos válidos por grado

export function modosMonedasParaGrado(grado: number): ModoMonedas[] {
  if (grado <= 0) return ['reconocer'];
  if (grado === 1) return ['contar', 'pagar'];
  return ['contar', 'pagar', 'vueltas'];
}

export function modosRelojesParaGrado(grado: number): ModoRelojes[] {
  if (grado <= 0) return ['encerrar'];
  if (grado <= 3) return ['leer', 'dibujar'];
  return ['leer', 'dibujar', 'transcurrido'];
}

export function modosRectaParaGrado(grado: number): ModoRecta[] {
  if (grado <= 0) return ['saltos'];
  if (grado <= 3) return ['completar', 'saltos'];
  return ['completar', 'saltos', 'fracciones-decimales'];
}

// ---------------------------------------------------------------- 1. Monedas y billetes colombianos

function descomponerEnPiezas(monto: number, permitidasDesc: readonly DenominacionCol[], maxPiezas: number): PiezaDinero[] | null {
  let restante = monto;
  const piezas: PiezaDinero[] = [];
  for (const d of permitidasDesc) {
    while (restante >= d && piezas.length < maxPiezas) {
      piezas.push(crearPieza(d));
      restante -= d;
    }
  }
  if (restante !== 0 || piezas.length === 0) return null;
  return piezas;
}

export function generarMonedasBilletes(
  contexto: ContextoTema,
  op: OpcionesFicha,
  personajeRuta: string,
): FichaMonedasBilletes {
  const azar = crearAzar(op.semilla * 131 + 17);
  const grado = contexto.grado;
  const modosValidos = modosMonedasParaGrado(grado);
  const modo: ModoMonedas = op.modoMonedas && modosValidos.includes(op.modoMonedas) ? op.modoMonedas : modosValidos[0];
  const cantidad = Math.max(2, Math.min(8, op.cantidad || 5));

  // Transición: reconocer monedas con dictado oral (Condiciones 2 y 3).
  if (grado <= 0 || modo === 'reconocer') {
    const n = Math.min(5, cantidad);
    const items: ItemMonedasBilletes[] = [];
    const metasBase: DenominacionCol[] = [100, 200, 500, 1000, 50];
    const metas = barajar(metasBase, azar);

    for (let i = 0; i < n; i++) {
      const objetivo = metas[i % metas.length];
      const distractores = barajar(
        MONEDAS_VIGENTES.filter((m) => m !== objetivo),
        azar,
      ).slice(0, 2);

      // Detalle 2: una sola moneda por opción para que el dictado del docente sea inequívoco.
      const opcionesCrudas = barajar([objetivo, ...distractores], azar).map((val) => ({
        valorObjetivo: val,
        piezas: [crearPieza(val)],
      }));
      const indiceCorrecto = opcionesCrudas.findIndex((o) => o.valorObjetivo === objetivo);
      const filaIcono = `Fila ${i + 1}`;
      const guionDocente = `Encierra la moneda de ${formatearPesos(objetivo)}.`;

      items.push({
        id: `mb-rec-${i}`,
        filaIcono,
        opcionesReconocer: opcionesCrudas,
        indiceCorrecto,
        piezas: opcionesCrudas[indiceCorrecto]?.piezas ?? [crearPieza(objetivo)],
        valorObjetivo: objetivo,
        guionDocente,
      });
    }

    return {
      tipo: 'monedas-billetes',
      modo: 'reconocer',
      titulo: 'Monedas de Colombia',
      consigna: 'Escucha a tu docente y encierra la moneda que te indique.',
      materia: contexto.materia,
      gradoNombre: contexto.gradoNombre,
      tituloTema: contexto.tituloTema,
      personajeRuta,
      ahorrarTinta: op.ahorrarTinta,
      conRespuestas: op.conRespuestas,
      renglonLibre: false,
      items,
    };
  }

  // Configuración estricta por rango de números del grado (Condición 2).
  // 1.° y 2.°: SOLO monedas vigentes hasta $1.000.
  // 3.°: monedas + billetes hasta $10.000.
  // 4.°: hasta $50.000.
  // 5.°: hasta $100.000.
  const esDos = op.hojasPorPagina === 2;
  const maxPiezas = esDos ? 4 : 5;
  const permitidasDesc: DenominacionCol[] =
    grado <= 2
      ? [1000, 500, 200, 100, 50]
      : grado === 3
        ? [10000, 5000, 2000, 1000, 500, 200, 100]
        : grado === 4
          ? [50000, 20000, 10000, 5000, 2000, 1000, 500, 200]
          : [100000, 50000, 20000, 10000, 5000, 2000, 1000, 500];

  const preciosPorGrado: number[] =
    grado === 1
      ? [200, 300, 400, 500, 600, 700, 800, 900, 1000]
      : grado === 2
        ? [150, 250, 300, 350, 400, 450, 550, 600, 650, 700, 750, 800, 850, 900]
        : grado === 3
          ? [1200, 1500, 2200, 2500, 3000, 3500, 4000, 4500, 5500, 6000, 7000, 7500, 8000, 8500]
          : grado === 4
            ? [3500, 4500, 6500, 8000, 12000, 15000, 18000, 22000, 25000, 32000, 35000, 42000]
            : [6500, 12500, 18000, 24000, 32000, 38500, 45000, 56000, 64000, 72000, 85000];

  const articulosBarajados = barajar(ARTICULOS_TIENDA, azar);
  const items: ItemMonedasBilletes[] = [];
  const usados = new Set<number>();

  if (modo === 'contar') {
    const montosPool = barajar(
      grado === 1
        ? [200, 300, 400, 500, 600, 700, 750, 800, 850, 900, 950, 1000]
        : grado === 2
          ? [250, 350, 450, 550, 650, 700, 750, 800, 850, 900, 950, 1000]
          : preciosPorGrado,
      azar,
    );

    for (let i = 0; i < cantidad; i++) {
      let piezas: PiezaDinero[] = [];
      let total = 0;
      for (const cand of montosPool) {
        if (usados.has(cand)) continue;
        // Para 1.° y 2.° evitamos una sola moneda de $1.000 cuando hay que contar (al menos 2 monedas).
        const descomp =
          grado <= 2 && cand === 1000
            ? [crearPieza(500), crearPieza(200), crearPieza(200), crearPieza(100)]
            : descomponerEnPiezas(
                cand,
                grado <= 2 ? permitidasDesc.filter((d) => d < cand) : permitidasDesc,
                maxPiezas,
              );
        if (descomp && descomp.length >= 2 && descomp.length <= maxPiezas) {
          piezas = descomp;
          total = cand;
          usados.add(cand);
          break;
        }
      }
      if (piezas.length === 0) {
        const d1 = permitidasDesc[Math.min(2, permitidasDesc.length - 1)];
        const d2 = permitidasDesc[Math.min(3, permitidasDesc.length - 1)];
        piezas = [crearPieza(d1), crearPieza(d2)];
        total = d1 + d2;
      }
      items.push({
        id: `mb-cnt-${i}`,
        piezas,
        valorObjetivo: total,
      });
    }
  } else if (modo === 'pagar') {
    const preciosPool = barajar(preciosPorGrado, azar);
    for (let i = 0; i < cantidad; i++) {
      const art = articulosBarajados[i % articulosBarajados.length];
      let precio = preciosPool[i % preciosPool.length];
      let solucion: PiezaDinero[] | null = null;

      for (const cand of preciosPool) {
        if (usados.has(cand)) continue;
        const p = descomponerEnPiezas(
          cand,
          grado <= 2 ? permitidasDesc.filter((d) => d <= cand) : permitidasDesc,
          Math.max(2, maxPiezas - 1),
        );
        if (p && p.length >= 1 && p.length <= maxPiezas - 1) {
          precio = cand;
          solucion = p;
          usados.add(cand);
          break;
        }
      }
      if (!solucion) {
        const d = permitidasDesc[Math.min(2, permitidasDesc.length - 1)];
        precio = d;
        solucion = [crearPieza(d)];
      }

      // Agrega 1 o 2 distractores sin pasar de maxPiezas (o maxPiezas + 1 en 1/hoja)
      const limiteTotal = esDos ? 4 : 5;
      const extrasNecesarias = Math.max(1, Math.min(2, limiteTotal - solucion.length));
      const distractorPool = permitidasDesc.filter((d) => d <= (grado <= 2 ? 500 : Math.max(2000, precio)));
      const etiquetadas: { pieza: PiezaDinero; esSol: boolean }[] = solucion.map((pieza) => ({ pieza, esSol: true }));
      for (let e = 0; e < extrasNecesarias; e++) {
        const d = distractorPool[entero(azar, 0, Math.max(0, distractorPool.length - 1))] ?? 100;
        etiquetadas.push({ pieza: crearPieza(d), esSol: false });
      }
      const mezcladas = barajar(etiquetadas, azar);
      const indicesSolucion = mezcladas
        .map((x, idx) => (x.esSol ? idx : -1))
        .filter((idx) => idx >= 0);

      items.push({
        id: `mb-pag-${i}`,
        piezas: mezcladas.map((x) => x.pieza),
        valorObjetivo: precio,
        articuloNombre: art?.es ? art.es.charAt(0).toUpperCase() + art.es.slice(1) : 'Artículo',
        dibujoRuta: art?.ruta,
        indicesSolucion,
      });
    }
  } else {
    // Vueltas: desde 2.° (en 2.° SOLO con monedas hasta $1.000; 3.°–5.° con billetes del rango del grado).
    const pagosDisponibles: DenominacionCol[] =
      grado <= 2
        ? [500, 1000]
        : grado === 3
          ? [2000, 5000, 10000]
          : grado === 4
            ? [10000, 20000, 50000]
            : [20000, 50000, 100000];

    const preciosPool = barajar(preciosPorGrado, azar);
    for (let i = 0; i < cantidad; i++) {
      const art = articulosBarajados[i % articulosBarajados.length];
      let pago: DenominacionCol = pagosDisponibles[i % pagosDisponibles.length];
      let precio = 0;

      for (const cand of preciosPool) {
        if (usados.has(cand)) continue;
        const pagoValido = pagosDisponibles.find((p) => p > cand && p - cand >= (grado <= 2 ? 50 : 500));
        if (pagoValido) {
          precio = cand;
          pago = pagoValido;
          usados.add(cand);
          break;
        }
      }
      if (!precio) {
        pago = pagosDisponibles[pagosDisponibles.length - 1];
        precio = Math.round(pago * 0.6 / 50) * 50;
      }

      items.push({
        id: `mb-vue-${i}`,
        piezas: [crearPieza(pago)],
        valorObjetivo: precio,
        articuloNombre: art?.es ? art.es.charAt(0).toUpperCase() + art.es.slice(1) : 'Compra',
        dibujoRuta: art?.ruta,
        pagoCon: pago,
        vueltas: pago - precio,
      });
    }
  }

  const tieneMonedas = items.some((it) => it.piezas.some((p) => p.tipo === 'moneda'));
  const tieneBilletes = items.some((it) => it.piezas.some((p) => p.tipo === 'billete'));
  const sujetoDinero =
    tieneMonedas && tieneBilletes
      ? 'las monedas y billetes'
      : tieneBilletes
        ? 'los billetes'
        : 'las monedas';

  const consigna =
    modo === 'contar'
      ? `Cuenta ${sujetoDinero} de cada recuadro y escribe cuánto dinero hay en total.`
      : modo === 'pagar'
        ? grado <= 2
          ? 'Observa el precio de cada producto y encierra las monedas exactas para pagarlo.'
          : 'Observa el precio de cada producto y encierra el dinero exacto para pagarlo.'
        : 'Observa el precio y el dinero con el que se paga, y calcula cuánto sobra de vueltas.';

  const titulo =
    grado <= 2
      ? 'Monedas de Colombia'
      : 'Monedas y billetes de Colombia';

  return {
    tipo: 'monedas-billetes',
    modo,
    titulo,
    consigna,
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta,
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: false,
    items,
  };
}

// ---------------------------------------------------------------- 2. Relojes

function fraseHoraDictado(h: HoraReloj): string {
  if (h.horas === 1) return 'la 1 en punto';
  return `las ${h.horas} en punto`;
}

export function generarRelojes(
  contexto: ContextoTema,
  op: OpcionesFicha,
  personajeRuta: string,
): FichaRelojes {
  const azar = crearAzar(op.semilla * 173 + 29);
  const grado = contexto.grado;
  const modosValidos = modosRelojesParaGrado(grado);
  const modo: ModoRelojes = op.modoRelojes && modosValidos.includes(op.modoRelojes) ? op.modoRelojes : modosValidos[0];
  const marcasSimples = grado <= 1;
  const cantidad = Math.max(2, Math.min(12, op.cantidad || 6));

  // Condición 3: Transición -> "Encierra el reloj que marca las 3" entre 3 relojes, dictado por el docente.
  if (grado <= 0 || modo === 'encerrar') {
    const n = Math.min(5, cantidad);
    const horasBase = barajar([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], azar);
    const items: ItemReloj[] = [];

    for (let i = 0; i < n; i++) {
      const hObj = horasBase[i % horasBase.length];
      // Distractores suficientemente separados en la esfera (>= 2 horas) para que sean claros al mirar.
      const distractores = barajar(
        horasBase.filter((h) => {
          const d = Math.abs(h - hObj);
          const dist = Math.min(d, 12 - d);
          return dist >= 2;
        }),
        azar,
      ).slice(0, 2);

      const opcionesHoras = barajar([hObj, ...distractores], azar).map((horas) => ({ horas, minutos: 0 }));
      const indiceCorrecto = opcionesHoras.findIndex((x) => x.horas === hObj);
      const filaIcono = `Fila ${i + 1}`;
      const hora: HoraReloj = { horas: hObj, minutos: 0 };

      items.push({
        id: `rel-enc-${i}`,
        filaIcono,
        opcionesHoras,
        indiceCorrecto,
        hora,
        guionDocente: `Encierra el reloj que marca ${fraseHoraDictado(hora)}.`,
      });
    }

    return {
      tipo: 'relojes',
      modo: 'encerrar',
      marcasSimples: true,
      titulo: 'La hora en el reloj',
      consigna: 'Escucha la hora que dice tu docente y encierra el reloj correcto.',
      materia: contexto.materia,
      gradoNombre: contexto.gradoNombre,
      tituloTema: contexto.tituloTema,
      personajeRuta,
      ahorrarTinta: op.ahorrarTinta,
      conRespuestas: op.conRespuestas,
      renglonLibre: false,
      items,
    };
  }

  const items: ItemReloj[] = [];
  const usadas = new Set<string>();

  if (modo === 'transcurrido') {
    const n = Math.min(6, cantidad);
    const intervalos = grado >= 5 ? [15, 20, 25, 35, 40, 45, 50] : [15, 30, 45];
    for (let i = 0; i < n; i++) {
      let hIni = entero(azar, 1, 11);
      let mIni = grado >= 5 ? entero(azar, 0, 11) * 5 : [0, 15, 30, 45][entero(azar, 0, 3)];
      let delta = intervalos[entero(azar, 0, intervalos.length - 1)];
      let clave = `${hIni}:${mIni}+${delta}`;
      let guard = 0;
      while (usadas.has(clave) && guard < 20) {
        hIni = entero(azar, 1, 11);
        mIni = grado >= 5 ? entero(azar, 0, 11) * 5 : [0, 15, 30, 45][entero(azar, 0, 3)];
        delta = intervalos[entero(azar, 0, intervalos.length - 1)];
        clave = `${hIni}:${mIni}+${delta}`;
        guard++;
      }
      usadas.add(clave);
      const totMin = (hIni % 12) * 60 + mIni + delta;
      const hFinRaw = Math.floor(totMin / 60) % 12;
      const horaFin: HoraReloj = { horas: hFinRaw === 0 ? 12 : hFinRaw, minutos: totMin % 60 };
      items.push({
        id: `rel-tr-${i}`,
        hora: { horas: hIni, minutos: mIni },
        horaFin,
        minutosPasados: delta,
        pedirDibujarFin: i % 2 === 1,
      });
    }
  } else {
    const minutosPool =
      grado === 1
        ? [0, 30]
        : grado === 2
          ? [0, 15, 30, 45]
          : grado === 3
            ? [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]
            : Array.from({ length: 60 }, (_, m) => m);

    for (let i = 0; i < cantidad; i++) {
      let horas = entero(azar, 1, 12);
      let minutos = minutosPool[entero(azar, 0, minutosPool.length - 1)];
      // En 1.° garantizamos mezcla de :00 y :30; en 2.° mezcla de cuartos y medias.
      if (grado === 1) minutos = i % 2 === 0 ? 0 : 30;
      else if (grado === 2) minutos = [0, 30, 15, 45][i % 4];

      let clave = `${horas}:${minutos}`;
      let guard = 0;
      while (usadas.has(clave) && guard < 30) {
        horas = entero(azar, 1, 12);
        if (grado >= 3) minutos = minutosPool[entero(azar, 0, minutosPool.length - 1)];
        clave = `${horas}:${minutos}`;
        guard++;
      }
      usadas.add(clave);
      items.push({ id: `rel-${i}`, hora: { horas, minutos } });
    }
  }

  const consigna =
    modo === 'leer'
      ? 'Observa las manecillas de cada reloj y escribe la hora en el recuadro.'
      : modo === 'dibujar'
        ? 'Lee la hora debajo de cada reloj y dibuja la manecilla corta (horas) y la larga (minutos).'
        : 'Calcula el tiempo transcurrido o dibuja la hora final en el segundo reloj.';

  return {
    tipo: 'relojes',
    modo,
    marcasSimples,
    titulo: modo === 'transcurrido' ? 'Tiempo en el reloj' : 'La hora en el reloj',
    consigna,
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta,
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: false,
    items,
  };
}

// ---------------------------------------------------------------- 3. Recta numérica

export function generarRectaNumerica(
  contexto: ContextoTema,
  op: OpcionesFicha,
  personajeRuta: string,
): FichaRectaNumerica {
  const azar = crearAzar(op.semilla * 199 + 43);
  const grado = contexto.grado;
  const modosValidos = modosRectaParaGrado(grado);
  const modo: ModoRecta = op.modoRecta && modosValidos.includes(op.modoRecta) ? op.modoRecta : modosValidos[0];
  const cantidad = Math.max(2, Math.min(8, op.cantidad || 5));
  const esDosHoriz = op.hojasPorPagina === 2 && op.orientacion === 'horizontal';
  const numMarcasBase = esDosHoriz ? 7 : 9;

  const items: ItemRectaNumerica[] = [];

  // Condición 3: en Transición no pide leer ni escribir números: saltos dibujados sobre 0..10 para seguir y encerrar la llegada.
  if (grado <= 0) {
    const n = Math.min(5, cantidad);
    const marcasCount = esDosHoriz ? 9 : 11; // 0..8 en media carta angosta, 0..10 en carta/oficio
    const usadas = new Set<string>();
    for (let i = 0; i < n; i++) {
      let inicio = entero(azar, 1, Math.max(2, marcasCount - 5));
      let pasos = entero(azar, 2, Math.min(4, marcasCount - 1 - inicio));
      let guard = 0;
      while (usadas.has(`${inicio}+${pasos}`) && guard < 20) {
        inicio = entero(azar, 0, Math.max(2, marcasCount - 4));
        pasos = entero(azar, 2, Math.min(4, marcasCount - 1 - inicio));
        guard++;
      }
      usadas.add(`${inicio}+${pasos}`);
      const fin = inicio + pasos;
      const marcas: MarcaRecta[] = Array.from({ length: marcasCount }, (_, k) => ({
        valor: k,
        etiqueta: String(k),
        oculto: false,
      }));
      items.push({
        id: `rn-t-${i}`,
        marcas,
        salto: {
          inicioIdx: inicio,
          finIdx: fin,
          pasos,
          direccion: 1,
          resultadoEtiqueta: String(fin),
          soloEncerrar: true,
        },
      });
    }

    return {
      tipo: 'recta-numerica',
      modo: 'saltos',
      titulo: 'Saltos en la recta numérica',
      consigna: 'Sigue los saltos con tu dedo desde el punto y encierra el número al que llegas.',
      materia: contexto.materia,
      gradoNombre: contexto.gradoNombre,
      tituloTema: contexto.tituloTema,
      personajeRuta,
      ahorrarTinta: op.ahorrarTinta,
      conRespuestas: op.conRespuestas,
      renglonLibre: false,
      items,
    };
  }

  const firmasRecta = new Set<string>();

  if (modo === 'fracciones-decimales') {
    const letras = ['A', 'B', 'C'];
    const enterosDec = barajar(grado >= 5 ? [0, 1, 2, 3, 4] : [0, 1, 2, 3], azar);
    const denomsFrac = barajar(grado >= 5 ? [4, 5, 6, 8, 10] : [3, 4, 5, 6, 8], azar);
    let idxDec = 0;
    let idxFrac = 0;

    for (let i = 0; i < cantidad; i++) {
      const usarFraccion = i % 2 === 1;
      if (usarFraccion) {
        let elegido: { marcas: MarcaRecta[]; firma: string } | null = null;
        for (let intento = 0; intento < 30; intento++) {
          const denom = denomsFrac[(idxFrac + intento) % denomsFrac.length];
          const totalMarcas = denom + 1; // 0 hasta 1
          const ocultos = barajar(
            Array.from({ length: denom - 1 }, (_, k) => k + 1),
            azar,
          )
            .slice(0, Math.min(3, denom - 1))
            .sort((a, b) => a - b);
          const firma = `F|${denom}|${ocultos.join(',')}`;
          if (firmasRecta.has(firma)) continue;
          const setOcultos = new Set(ocultos);
          let idxLetra = 0;
          const marcas: MarcaRecta[] = Array.from({ length: totalMarcas }, (_, k) => {
            const oculto = setOcultos.has(k);
            const etiqueta = k === 0 ? '0' : k === denom ? '1' : `${k}/${denom}`;
            return {
              valor: k / denom,
              etiqueta,
              oculto,
              letra: oculto ? letras[idxLetra++] : undefined,
            };
          });
          elegido = { marcas, firma };
          break;
        }
        idxFrac++;
        if (elegido) {
          firmasRecta.add(elegido.firma);
          items.push({ id: `rn-fd-${i}`, marcas: elegido.marcas });
        }
      } else {
        const paso = esDosHoriz ? 0.2 : 0.1;
        const totalMarcas = esDosHoriz ? 6 : 11;
        let elegido: { marcas: MarcaRecta[]; firma: string } | null = null;
        for (let intento = 0; intento < 30; intento++) {
          const enteroIni = enterosDec[(idxDec + intento) % enterosDec.length];
          const ocultos = barajar(
            Array.from({ length: totalMarcas - 2 }, (_, k) => k + 1),
            azar,
          )
            .slice(0, Math.min(3, totalMarcas - 2))
            .sort((a, b) => a - b);
          // Prioriza intervalos distintos; solo reutiliza un entero si ya se agotaron todos.
          const firmaBase = `D|${enteroIni}|${paso}`;
          const firmaExacta = `${firmaBase}|${ocultos.join(',')}`;
          if ((intento < enterosDec.length && firmasRecta.has(firmaBase)) || firmasRecta.has(firmaExacta)) {
            continue;
          }
          const setOcultos = new Set(ocultos);
          let idxLetra = 0;
          const marcas: MarcaRecta[] = Array.from({ length: totalMarcas }, (_, k) => {
            const val = Number((enteroIni + k * paso).toFixed(1));
            const oculto = setOcultos.has(k);
            return {
              valor: val,
              etiqueta: formatearDecimalCo(val, 1),
              oculto,
              letra: oculto ? letras[idxLetra++] : undefined,
            };
          });
          firmasRecta.add(firmaBase);
          elegido = { marcas, firma: firmaExacta };
          break;
        }
        idxDec++;
        if (elegido) {
          firmasRecta.add(elegido.firma);
          items.push({ id: `rn-fd-${i}`, marcas: elegido.marcas });
        }
      }
    }
  } else {
    // Rango y paso estrictamente alineados con cada grado (Condición 2 y Detalle 5).
    const configGrado = (i: number): { inicio: number; paso: number; nMarcas: number } => {
      if (grado === 1) {
        // En saltos de 1.° la recta va siempre de 1 en 1; el paso de 2 se reserva para "completar".
        const paso = modo === 'completar' && i % 3 === 2 ? 2 : 1;
        const nMarcas = esDosHoriz ? 7 : 10;
        const maxInicio = Math.max(0, 20 - paso * (nMarcas - 1));
        const inicio = paso === 2 ? 0 : entero(azar, 0, maxInicio);
        return { inicio, paso, nMarcas };
      }
      if (grado === 2) {
        const paso = i % 2 === 0 ? 5 : 10;
        const nMarcas = esDosHoriz ? 7 : 9;
        const maxPasos = Math.max(0, Math.floor((100 - paso * (nMarcas - 1)) / paso));
        const inicio = entero(azar, 0, maxPasos) * paso;
        return { inicio, paso, nMarcas };
      }
      if (grado === 3) {
        const paso = i % 2 === 0 ? 50 : 100;
        const nMarcas = esDosHoriz ? 7 : 9;
        const maxPasos = Math.max(0, Math.floor((1000 - paso * (nMarcas - 1)) / paso));
        const inicio = entero(azar, 0, maxPasos) * paso;
        return { inicio, paso, nMarcas };
      }
      // 4.° y 5.°
      const paso = [200, 250, 500, 1000][i % 4];
      const nMarcas = esDosHoriz ? 6 : 8;
      const tope = grado >= 5 ? 10000 : 8000;
      const maxPasos = Math.max(0, Math.floor((tope - paso * (nMarcas - 1)) / paso));
      const inicio = entero(azar, 0, maxPasos) * paso;
      return { inicio, paso, nMarcas };
    };

    for (let i = 0; i < cantidad; i++) {
      if (modo === 'completar') {
        let elegido: { marcas: MarcaRecta[]; firma: string; firmaRango: string } | null = null;
        for (let intento = 0; intento < 30; intento++) {
          const { inicio, paso, nMarcas } = configGrado(i);
          const cantHuecos = Math.min(esDosHoriz ? 3 : 4, Math.max(2, nMarcas - 4));
          // Mantiene siempre al menos el primer y el segundo visibles para que el paso sea inequívoco.
          const indicesElegibles = Array.from({ length: nMarcas - 2 }, (_, k) => k + 2);
          const ocultosArr = barajar(indicesElegibles, azar).slice(0, cantHuecos).sort((a, b) => a - b);
          const firmaRango = `CR|${inicio}|${paso}`;
          const firma = `C|${inicio}|${paso}|${ocultosArr.join(',')}`;
          if ((intento < 12 && firmasRecta.has(firmaRango)) || firmasRecta.has(firma)) continue;
          const ocultos = new Set(ocultosArr);
          const marcas: MarcaRecta[] = Array.from({ length: nMarcas }, (_, k) => {
            const v = inicio + k * paso;
            return { valor: v, etiqueta: formatearEnteroCo(v), oculto: ocultos.has(k) };
          });
          elegido = { marcas, firma, firmaRango };
          break;
        }
        if (elegido) {
          firmasRecta.add(elegido.firmaRango);
          firmasRecta.add(elegido.firma);
          items.push({ id: `rn-c-${i}`, marcas: elegido.marcas });
        }
      } else {
        // Modo saltos (1.° a 5.°): suma o resta en la recta numérica sin repetir operaciones ni rectas
        const esResta = i % 2 === 1;
        let elegido: { item: ItemRectaNumerica; firma: string; firmaOp: string } | null = null;
        for (let intento = 0; intento < 30; intento++) {
          const { inicio, paso, nMarcas } = configGrado(i);
          const pasos = entero(azar, 2, Math.min(4, Math.max(2, nMarcas - 3)));
          const inicioIdx = esResta
            ? entero(azar, pasos + 1, nMarcas - 1)
            : entero(azar, 0, nMarcas - 1 - pasos);
          const direccion: 1 | -1 = esResta ? -1 : 1;
          const finIdx = inicioIdx + direccion * pasos;
          const valIni = inicio + inicioIdx * paso;
          const valSalto = pasos * paso;
          const valFin = inicio + finIdx * paso;
          const signo = esResta ? '-' : '+';
          const opTexto = `${formatearEnteroCo(valIni)} ${signo} ${formatearEnteroCo(valSalto)} =`;
          const firmaOp = `SO|${opTexto}`;
          const firma = `S|${inicio}|${paso}|${inicioIdx}|${finIdx}`;
          if (firmasRecta.has(firmaOp) || firmasRecta.has(firma)) continue;

          const marcas: MarcaRecta[] = Array.from({ length: nMarcas }, (_, k) => {
            const v = inicio + k * paso;
            return { valor: v, etiqueta: formatearEnteroCo(v), oculto: false };
          });

          elegido = {
            firma,
            firmaOp,
            item: {
              id: `rn-s-${i}`,
              marcas,
              salto: {
                inicioIdx,
                finIdx,
                pasos,
                direccion,
                operacionTexto: opTexto,
                resultadoEtiqueta: formatearEnteroCo(valFin),
                soloEncerrar: false,
              },
            },
          };
          break;
        }
        if (elegido) {
          firmasRecta.add(elegido.firmaOp);
          firmasRecta.add(elegido.firma);
          items.push(elegido.item);
        }
      }
    }
  }

  // Fallback de seguridad por si numMarcasBase se necesitara
  void numMarcasBase;

  const consigna =
    modo === 'completar'
      ? 'Escribe los números que faltan en cada recta numérica.'
      : modo === 'saltos'
        ? 'Da los saltos en la recta numérica desde el punto y escribe el resultado.'
        : 'Observa las divisiones de cada recta y escribe el decimal o la fracción que falta.';

  return {
    tipo: 'recta-numerica',
    modo,
    titulo: 'Recta numérica',
    consigna,
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta,
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: false,
    items,
  };
}

// ---------------------------------------------------------------- 4. Ordenar la oración

/** Preserva "I" y sus contracciones ("I'm", "I've", "I'll", "I'd") siempre en mayúscula en inglés (Condición 5). */
function esPronombreInglesI(palabra: string): boolean {
  const limpia = palabra.replace(/^[¿¡"'«“]+|[.!?,:;"'»”]+$/g, '');
  return /^i(?:'(?:m|ve|ll|d))?$/i.test(limpia);
}

function capitalizarPronombreInglesI(palabra: string): string {
  return palabra.replace(/^([¿¡"'«“]*)i(?=(?:'(?:m|ve|ll|d))?(?:[.!?,:;"'»”]*$))/i, '$1I');
}

function minusculaSegura(palabra: string, esIngles: boolean): string {
  if (!palabra) return palabra;
  if (esIngles && esPronombreInglesI(palabra)) return capitalizarPronombreInglesI(palabra);
  // Respeta nombres propios o siglas ya en mayúsculas completas.
  if (palabra.length >= 2 && palabra === palabra.toUpperCase() && /[A-ZÁÉÍÓÚÑ]/.test(palabra)) {
    return palabra;
  }
  const match = /^([¿¡"'«“]*)(.)(.*)$/.exec(palabra);
  if (!match) return palabra;
  return `${match[1]}${match[2].toLowerCase()}${match[3]}`;
}

/** Permuta garantizando que las tarjetas nunca salgan ya en el orden original. */
function desordenarVerificado<T>(lista: readonly T[], azar: () => number, clave: (x: T) => string): T[] {
  if (lista.length <= 1) return [...lista];
  const orig = lista.map(clave).join('|');
  for (let intento = 0; intento < 20; intento++) {
    const cand = barajar(lista, azar);
    if (cand.map(clave).join('|') !== orig) return cand;
  }
  // Rotación forzada de respaldo
  return [...lista.slice(1), lista[0]];
}

function buscarDibujoParaOracion(oracion: string, contexto: ContextoTema): string | undefined {
  const normOracion = ` ${normalizar(oracion).replace(/[^a-z0-9\s]/g, ' ')} `;
  // 1) Busca primero entre las palabras del propio tema (que ya traen imagenCartilla o coincidencia).
  for (const p of contexto.palabras) {
    const en = normalizar(p.en);
    const es = normalizar(p.es);
    if ((en && normOracion.includes(` ${en} `)) || (es && normOracion.includes(` ${es} `))) {
      if (p.imagenCartilla) return p.imagenCartilla;
      const hitObj = OBJETOS_DIBUJO.find(
        (o) => normalizar(o.es) === es || o.clavesEn.some((c) => normalizar(c) === en),
      );
      if (hitObj) return hitObj.ruta;
    }
  }
  // 2) Busca coincidencias directas en dibujos.json (palabras de >= 3 letras).
  for (const o of OBJETOS_DIBUJO) {
    const es = normalizar(o.es);
    if (es.length >= 3 && normOracion.includes(` ${es} `)) return o.ruta;
    for (const c of o.clavesEn) {
      const cn = normalizar(c);
      if (cn.length >= 3 && normOracion.includes(` ${cn} `)) return o.ruta;
    }
  }
  return undefined;
}

export function generarOrdenarOracion(
  contexto: ContextoTema,
  op: OpcionesFicha,
  personajeRuta: string,
): FichaOrdenarOracion {
  const azar = crearAzar(op.semilla * 227 + 61);
  const grado = contexto.grado;
  const esIngles = contexto.materia === 'Inglés';
  const cantidad = Math.max(2, Math.min(8, op.cantidad || 5));

  // Condición 4: SOLO oraciones escritas por el docente o extraídas realmente de materiales/*.json / cartilla.json.
  const propias = parsearOracionesDocente(op.oracionesPropias);
  const realesTema = (contexto.oraciones ?? []).filter((o) => o.trim().length > 0);
  const fuente = propias.length > 0 ? propias : realesTema;

  // Prioriza las longitudes más adecuadas para el grado sin descartar oraciones reales cuando hay pocas.
  const maxPalabrasIdeal = grado <= 1 ? 5 : grado === 2 ? 6 : grado === 3 ? 7 : 9;
  const ordenadasPorAdecuacion = [
    ...fuente.filter((o) => o.split(/\s+/).length <= maxPalabrasIdeal),
    ...fuente.filter((o) => o.split(/\s+/).length > maxPalabrasIdeal),
  ];

  // Si el docente escribió sus propias oraciones, respetamos su selección (barajando solo si hay más que la cantidad).
  const seleccion =
    ordenadasPorAdecuacion.length > cantidad
      ? barajar(ordenadasPorAdecuacion, azar).slice(0, cantidad)
      : ordenadasPorAdecuacion.slice(0, cantidad);

  const mostrarPistaPrimera = grado <= 2;
  const pautaTresLineas = grado <= 2;
  const lecturaOralDocente = grado === 1;

  const items: ItemOrdenarOracion[] = seleccion.map((oracionRaw, idx) => {
    const oracion = oracionRaw.trim();
    const tokensCrudos = oracion.split(/\s+/).filter(Boolean);
    const tarjetasBase = tokensCrudos.map((tok, i) => {
      // Condición 5:
      // - En 1.° y 2.° se conserva el texto y se marca la primera tarjeta con pista visual ① (no depende de mayúscula).
      // - Desde 3.° se quita la mayúscula inicial salvo "I" / "I'm"… en inglés.
      let texto = tok;
      if (!mostrarPistaPrimera && i === 0) {
        texto = minusculaSegura(tok, esIngles);
      } else if (esIngles && esPronombreInglesI(tok)) {
        // Garantiza "I" en mayúscula en cualquier posición y grado.
        texto = capitalizarPronombreInglesI(tok);
      }
      return { texto, esPrimera: i === 0 };
    });

    const tarjetas = desordenarVerificado(tarjetasBase, azar, (t) => `${t.esPrimera ? '1' : '0'}:${t.texto}`);
    const dibujoRuta = grado <= 2 ? buscarDibujoParaOracion(oracion, contexto) : undefined;

    return {
      id: `oo-${idx}`,
      oracion,
      tarjetas,
      dibujoRuta,
    };
  });

  const consigna =
    grado === 1
      ? 'Escucha a tu docente, ordena las tarjetas empezando por la marca 1 y escribe la oración.'
      : grado === 2
        ? 'Ordena las tarjetas empezando por la marca 1 y escribe la oración completa en la pauta.'
        : 'Ordena las palabras de cada grupo y escribe la oración completa con mayúscula inicial y punto final.';

  return {
    tipo: 'ordenar-oracion',
    titulo: 'Ordena la oración',
    consigna,
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta,
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: false,
    items,
    mostrarPistaPrimera,
    pautaTresLineas,
    lecturaOralDocente,
  };
}
