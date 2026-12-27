// Trae las grabaciones en español desde paquetes pequeños (`public/voz-es/`) para no subir miles de archivos sueltos.
import { claveVoz } from './claveVoz';

type IndiceGrabadas = {
  p: string[];
  c: Record<string, [paquete: number, inicio: number, largo: number]>;
};

/** Si no llega en este plazo, esa frase sale con la voz del aparato para no trabar la lectura. */
const MS_ESPERA = 1500;
/** Solo se retienen los paquetes más recientes para cuidar la memoria en celulares básicos. */
const MAX_PAQUETES = 12;
const BASE = `${import.meta.env.BASE_URL}voz-es/`;

let indice: IndiceGrabadas | null = null;
let pidiendoIndice: Promise<IndiceGrabadas | null> | null = null;
const paquetes = new Map<string, ArrayBuffer>();
const pidiendoPaquete = new Map<string, Promise<ArrayBuffer | null>>();

const esEspanol = (idioma: string) => idioma.toLowerCase().startsWith('es');

function cargarIndice(): Promise<IndiceGrabadas | null> {
  if (indice) return Promise.resolve(indice);
  if (!pidiendoIndice) {
    // Sin internet sirve el índice de la última vez: los paquetes ya oídos quedan guardados en el aparato y suenan igual.
    pidiendoIndice = fetch(`${BASE}indice.json`)
      .catch(() => fetch(`${BASE}indice.json`, { cache: 'force-cache' }))
      .then((r) => (r.ok ? (r.json() as Promise<IndiceGrabadas>) : null))
      .then((datos) => {
        if (datos && Array.isArray(datos.p) && datos.c) {
          indice = datos;
          return datos;
        }
        // Si falló o no vino un índice válido, se permite reintentar en el siguiente llamado.
        pidiendoIndice = null;
        return null;
      })
      .catch(() => {
        pidiendoIndice = null;
        return null;
      });
  }
  return pidiendoIndice;
}

function guardarPaquete(huella: string, datos: ArrayBuffer) {
  paquetes.delete(huella);
  paquetes.set(huella, datos);
  if (paquetes.size > MAX_PAQUETES) {
    const masViejo = paquetes.keys().next().value;
    if (masViejo !== undefined) paquetes.delete(masViejo);
  }
}

function cargarPaquete(huella: string): Promise<ArrayBuffer | null> {
  const guardado = paquetes.get(huella);
  if (guardado) {
    // Reinsertarlo lo marca como el más usado recientemente.
    paquetes.delete(huella);
    paquetes.set(huella, guardado);
    return Promise.resolve(guardado);
  }
  const enCurso = pidiendoPaquete.get(huella);
  if (enCurso) return enCurso;
  const promesa = fetch(`${BASE}p/${huella}.bin`)
    .then((r) => (r.ok ? r.arrayBuffer() : null))
    .then((datos) => {
      pidiendoPaquete.delete(huella);
      if (!datos) return null;
      guardarPaquete(huella, datos);
      return datos;
    })
    .catch(() => {
      pidiendoPaquete.delete(huella);
      return null;
    });
  pidiendoPaquete.set(huella, promesa);
  return promesa;
}

function cortarAudio(datos: ArrayBuffer, inicio: number, largo: number): Blob | null {
  if (inicio < 0 || largo <= 0 || inicio + largo > datos.byteLength) return null;
  return new Blob([datos.slice(inicio, inicio + largo)], { type: 'audio/mpeg' });
}

async function buscarBlob(clave: string): Promise<Blob | null> {
  const ind = await cargarIndice();
  if (!ind) return null;
  const entrada = ind.c[clave];
  if (!entrada) return null;
  const [numPaquete, inicio, largo] = entrada;
  const huella = ind.p[numPaquete];
  if (!huella) return null;
  const datos = await cargarPaquete(huella);
  if (!datos) return null;
  return cortarAudio(datos, inicio, largo);
}

/** La grabación de esa frase, o null si no hay, si no llega a tiempo o si no hay red. */
export function traerGrabada(texto: string, idioma: string): Promise<Blob | null> {
  if (!esEspanol(idioma)) return Promise.resolve(null);
  const clave = claveVoz(texto, 'es');
  if (indice) {
    const entrada = indice.c[clave];
    if (!entrada) return Promise.resolve(null);
    const huella = indice.p[entrada[0]];
    if (!huella) return Promise.resolve(null);
    const guardado = paquetes.get(huella);
    if (guardado) {
      paquetes.delete(huella);
      paquetes.set(huella, guardado);
      return Promise.resolve(cortarAudio(guardado, entrada[1], entrada[2]));
    }
  }
  return new Promise((resolver) => {
    let listo = false;
    const plazo = window.setTimeout(() => {
      if (listo) return;
      listo = true;
      resolver(null);
    }, MS_ESPERA);
    buscarBlob(clave)
      .then((blob) => {
        if (listo) return;
        listo = true;
        window.clearTimeout(plazo);
        resolver(blob);
      })
      .catch(() => {
        if (listo) return;
        listo = true;
        window.clearTimeout(plazo);
        resolver(null);
      });
  });
}

/** Trae desde ya el paquete donde están esas frases, para que suenen sin espera. */
export function adelantarGrabadas(frases: [texto: string, idioma: string][]): void {
  const claves = frases.filter(([, idioma]) => esEspanol(idioma)).map(([texto]) => claveVoz(texto, 'es'));
  if (claves.length === 0) return;
  void cargarIndice().then((ind) => {
    if (!ind) return;
    const huellas = new Set<string>();
    for (const clave of claves) {
      const entrada = ind.c[clave];
      if (!entrada) continue;
      const huella = ind.p[entrada[0]];
      if (huella) huellas.add(huella);
    }
    // No se piden más paquetes que el tope de caché para no expulsar los recién traídos.
    let pedidos = 0;
    for (const huella of huellas) {
      if (pedidos >= MAX_PAQUETES) break;
      pedidos += 1;
      void cargarPaquete(huella);
    }
  });
}
